import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/config';
import NotificationIcon from '../assets/notification.svg';
import MoreCirclesIcon from '../assets/more-circles.svg';
import ListFilterIcon from '../assets/list-filter.svg';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showSearch?: boolean;
  activeTab?: 'all' | 'my';
  onTabChange?: (tab: 'all' | 'my') => void;
  onSearch?: (text: string) => void;
  rightComponent?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  onBack,
  showSearch = false,
  activeTab = 'all',
  onTabChange,
  onSearch,
  rightComponent,
}) => {
  const [searchText, setSearchText] = useState('');
  const insets = useSafeAreaInsets();
  const paddingTop = insets.top + 10;

  const handleSearch = (text: string) => {
    setSearchText(text);
    onSearch?.(text);
  };

  if (showSearch) {
    return (
      <View style={[styles.container, { paddingTop }]}>
        <View style={styles.topRow}>
          <View style={styles.searchInputWrapper}>
            <Feather name="search" size={22} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher..."
              placeholderTextColor="#64748B"
              value={searchText}
              onChangeText={handleSearch}
              numberOfLines={1}
              multiline={false}
            />
          </View>
          
          <TouchableOpacity style={styles.filterButton}>
            <ListFilterIcon width={24} height={24} color={COLORS.primary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <NotificationIcon width={26} height={26} color={COLORS.black} />
            <View/>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.iconButton}>
            <MoreCirclesIcon width={26} height={26} color={COLORS.black} />
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'all' && styles.activeTab]}
            onPress={() => onTabChange?.('all')}
          >
            <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
              Tous les voitures
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'my' && styles.activeTab]}
            onPress={() => onTabChange?.('my')}
          >
            <Text style={[styles.tabText, activeTab === 'my' && styles.activeTabText]}>
              Mes voitures
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.simpleContainer, { paddingTop }]}>
      <View style={styles.simpleContent}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.black} />
          </TouchableOpacity>
        )}
        
        <Text style={styles.simpleTitle}>{title}</Text>
        
        <View style={styles.simpleActions}>
          {rightComponent ? rightComponent : (
            <>
              <TouchableOpacity style={styles.iconButton}>
                <NotificationIcon width={24} height={24} color={COLORS.black} />
                <View />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <MoreCirclesIcon width={24} height={24} color={COLORS.black} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    borderRadius: 999,
    paddingHorizontal: 12,
    height: 48,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.black,
    fontWeight: '500',
    padding: 0,
    height: '100%',
    textAlignVertical: 'center',
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  iconButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 999,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 10, height: 14 },
    shadowOpacity: 0.12,
    shadowRadius: 56,
    elevation: 5,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#23272e',
  },
  activeTabText: {
    color: COLORS.white,
  },
  
  simpleContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  simpleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 4,
  },
  simpleTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.black,
    flex: 1,
    marginLeft: 16,
  },
  simpleActions: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
});

export default Header;
