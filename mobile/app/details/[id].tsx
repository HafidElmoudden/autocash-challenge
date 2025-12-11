import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import Header from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import CustomPicker from '../../components/CustomPicker';
import { voitureService } from '../../services/api';
import { Voiture } from '../../types';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../../constants/config';
import EditIcon from '../../assets/edit.svg';
import UserCheckIcon from '../../assets/user-check.svg';
import CarFrontIcon from '../../assets/car-front.svg';
import UploadIcon from '../../assets/upload.svg';

export default function VoitureDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [voiture, setVoiture] = useState<Voiture | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadVoitureDetails();
    }
  }, [id]);

  const loadVoitureDetails = async () => {
    try {
      setLoading(true);
      const data = await voitureService.getVoitureById(Number(id));
      setVoiture(data);
    } catch (error) {
      console.error('Error loading voiture details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
        <Header showBack onBack={() => router.back()} title="Détails" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!voiture) {
    return (
      <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
        <Header showBack onBack={() => router.back()} title="Détails" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Voiture non trouvée</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <Header
        title="Détails de la voiture"
        showBack
        onBack={() => router.back()}
        rightComponent={
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Feather name="more-horizontal" size={24} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Prix</Text>
          <View style={styles.customPriceInput}>
            <Text style={styles.priceValue}>{voiture.prix.toLocaleString()} DH</Text>
            <EditIcon width={20} height={20} color={COLORS.black} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <UserCheckIcon width={24} height={24} color={COLORS.white} />
            </View>
            <Text style={styles.sectionTitle}>Informations du vendeur</Text>
          </View>

          <CustomPicker
            label="Type vendeur"
            value={voiture.typeVendeur}
            onValueChange={() => {}}
            options={[{ label: voiture.typeVendeur, value: voiture.typeVendeur }]}
            placeholder={voiture.typeVendeur}
            // disabled
          />

          <CustomPicker
            label="Nom du vendeur"
            value={voiture.nomVendeur}
            onValueChange={() => {}}
            options={[{ label: voiture.nomVendeur, value: voiture.nomVendeur }]}
            placeholder={voiture.nomVendeur}
            // disabled
          />

          <CustomInput
            label="Tél"
            value={voiture.telephone}
            onChangeText={() => {}}
            keyboardType="phone-pad"
            placeholder={voiture.telephone}
            // editable={false}
          />

          <CustomInput
            label="Email"
            value={voiture.email}
            onChangeText={() => {}}
            keyboardType="email-address"
            placeholder={voiture.email}
            autoCapitalize="none"
            // editable={false}
          />

          <CustomPicker
            label="Ville"
            value={voiture.ville}
            onValueChange={() => {}}
            options={[{ label: voiture.ville, value: voiture.ville }]}
            placeholder={voiture.ville}
            // disabled
          />

          <CustomInput
            label="Adresse"
            value={voiture.adresse}
            onChangeText={() => {}}
            placeholder={voiture.adresse}
            // editable={false}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <CarFrontIcon width={24} height={24} color={COLORS.white} />
            </View>
            <Text style={styles.sectionTitle}>Informations de la voiture</Text>
          </View>

          <CustomPicker
            label="Marque"
            value={voiture.marque}
            onValueChange={() => {}}
            options={[{ label: voiture.marque, value: voiture.marque }]}
            placeholder={voiture.marque}
            // disabled
          />

          <CustomPicker
            label="Modèle"
            value={voiture.modele}
            onValueChange={() => {}}
            options={[{ label: voiture.modele, value: voiture.modele }]}
            placeholder={voiture.modele}
            // disabled
          />

          <CustomPicker
            label="Année de mise en circulation"
            value={voiture.annee.toString()}
            onValueChange={() => {}}
            options={[{ label: voiture.annee.toString(), value: voiture.annee.toString() }]}
            placeholder={voiture.annee.toString()}
            // disabled
          />

          <CustomPicker
            label="Mois de mise en circulation"
            value={voiture.mois.toString().padStart(2, '0')}
            onValueChange={() => {}}
            options={[{ label: voiture.mois.toString().padStart(2, '0'), value: voiture.mois.toString() }]}
            placeholder={voiture.mois.toString().padStart(2, '0')}
            // disabled
          />

          <CustomInput
            label="Kilométrage"
            value={voiture.kilometrage.toString()}
            onChangeText={() => {}}
            keyboardType="numeric"
            placeholder={voiture.kilometrage.toString()}
            // editable={false}
          />

          <CustomPicker
            label="Ville"
            value={voiture.ville}
            onValueChange={() => {}}
            options={[{ label: voiture.ville, value: voiture.ville }]}
            placeholder={voiture.ville}
            // disabled
          />

          <View style={styles.photoSection}>
            <Text style={styles.photoLabel}>Photo voiture</Text>
            
            {voiture.photoUrl ? (
              <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: voiture.photoUrl }} style={styles.imagePreview as any} />
              </View>
            ) : (
              <View style={styles.customPhotoButton}>
                <Text style={styles.photoButtonText}>Aucune photo</Text>
                <UploadIcon width={20} height={20} color={COLORS.gray400} />
              </View>
            )}
          </View>
        </View>

        <CustomButton
          title="Retour"
          onPress={() => router.back()}
          style={styles.confirmButton}
        />
      </ScrollView>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.danger,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  priceContainer: {
    marginBottom: SPACING.lg,
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: '300' as const,
    color: COLORS.black,
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  customPriceInput: {
    backgroundColor: COLORS.inputBackground,
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceValue: {
    fontSize: 14,
    color: COLORS.black,
    fontWeight: '500' as const,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  sectionIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 40,
    borderColor: COLORS.primaryLight,
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    color: COLORS.text,
    flex: 1,
  },
  photoSection: {
    marginTop: SPACING.md,
  },
  photoLabel: {
    fontSize: 14,
    fontWeight: '300' as const,
    color: COLORS.black,
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  customPhotoButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  photoButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.gray400,
  },
  imagePreviewContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  confirmButton: {
    marginTop: SPACING.lg,
  },
});
