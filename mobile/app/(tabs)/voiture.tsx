import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import VoitureCard from '../../components/VoitureCard';
import CustomButton from '../../components/CustomButton';
import { voitureService } from '../../services/api';
import { Voiture } from '../../types';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants/config';

export default function VoitureScreen() {
  const router = useRouter();
  const [voitures, setVoitures] = useState<Voiture[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'my'>('all');

  useEffect(() => {
    loadVoitures();
  }, []);

  const loadVoitures = async () => {
    try {
      setLoading(true);
      const data = await voitureService.getAllVoitures();
      setVoitures(data);
    } catch (error) {
      console.error('Error loading voitures:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadVoitures();
    setRefreshing(false);
  };

  const handleSearch = async (text: string) => {
    try {
      if (text.trim() === '') {
        await loadVoitures();
      } else {
        setLoading(true);
        const data = await voitureService.searchVoitures(text);
        setVoitures(data);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error searching voitures:', error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <Header 
        showSearch 
        activeTab={selectedFilter} 
        onTabChange={(tab) => setSelectedFilter(tab)} 
        onSearch={handleSearch}
      />
      
      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <>
          <FlatList
            data={voitures}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            renderItem={({ item }) => (
              <VoitureCard 
                voiture={item} 
                onPress={() => router.push(`/details/${item.id}`)}
              />
            )}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={COLORS.primary}
              />
            }
          />

          {/* Floating Action Button */}
          <TouchableOpacity
            style={styles.fab}
            onPress={() => router.push('/add-voiture')}
            activeOpacity={90}
          >
            <Ionicons name="add" size={30} color={COLORS.white} />
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: 200,
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: 140,
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.full,
    borderColor: COLORS.white,
    borderWidth: 4,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
