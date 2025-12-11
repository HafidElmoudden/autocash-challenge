import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import CustomPicker from '../components/CustomPicker';
import { voitureService } from '../services/api';
import { VoitureFormData } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, TYPOGRAPHY } from '../constants/config';
import EditIcon from '../assets/edit.svg';
import UserCheckIcon from '../assets/user-check.svg';
import CarFrontIcon from '../assets/car-front.svg';
import UploadIcon from '../assets/upload.svg';

export default function AddVoitureScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<VoitureFormData>({
    prix: '',
    typeVendeur: '',
    nomVendeur: '',
    telephone: '',
    email: '',
    ville: '',
    adresse: '',
    marque: '',
    modele: '',
    annee: '',
    mois: '',
    kilometrage: '',
  });

  const typeVendeurOptions = [
    { label: 'Professionnel', value: 'Professionnel' },
    { label: 'Particulier', value: 'Particulier' },
  ];

  const marqueOptions = [
    { label: 'Audi', value: 'Audi' },
    { label: 'BMW', value: 'BMW' },
    { label: 'Mercedes', value: 'Mercedes' },
    { label: 'Volkswagen', value: 'Volkswagen' },
    { label: 'Peugeot', value: 'Peugeot' },
    { label: 'Renault', value: 'Renault' },
    { label: 'Dacia', value: 'Dacia' },
    { label: 'Hyundai', value: 'Hyundai' },
    { label: 'Kia', value: 'Kia' },
    { label: 'Toyota', value: 'Toyota' },
    { label: 'Ford', value: 'Ford' },
    { label: 'Citroen', value: 'Citroen' },
    { label: 'Fiat', value: 'Fiat' },
    { label: 'Opel', value: 'Opel' },
    { label: 'Seat', value: 'Seat' },
    { label: 'Skoda', value: 'Skoda' },
    { label: 'Porsche', value: 'Porsche' },
  ];

  const modeleOptions = [
    { label: 'A5', value: 'A5' },
    { label: 'A4', value: 'A4' },
    { label: 'A3', value: 'A3' },
    { label: 'i20', value: 'i20' },
    { label: 'Sandero', value: 'Sandero' },
    { label: 'Picanto', value: 'Picanto' },
    { label: 'Cayman 2', value: 'Cayman 2' },
  ];

  const villeOptions = [
    { label: 'Casablanca', value: 'Casablanca' },
    { label: 'Rabat', value: 'Rabat' },
    { label: 'Fes', value: 'Fes' },
    { label: 'Marrakech', value: 'Marrakech' },
    { label: 'Tanger', value: 'Tanger' },
    { label: 'Agadir', value: 'Agadir' },
    { label: 'Meknes', value: 'Meknes' },
    { label: 'Oujda', value: 'Oujda' },
    { label: 'Kenitra', value: 'Kenitra' },
    { label: 'Tetouan', value: 'Tetouan' },
    { label: 'Safi', value: 'Safi' },
  ];

  const anneeOptions = Array.from({ length: 30 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: year.toString(), value: year.toString() };
  });

  const moisOptions = [
    { label: '01', value: '1' },
    { label: '02', value: '2' },
    { label: '03', value: '3' },
    { label: '04', value: '4' },
    { label: '05', value: '5' },
    { label: '06', value: '6' },
    { label: '07', value: '7' },
    { label: '08', value: '8' },
    { label: '09', value: '9' },
    { label: '10', value: '10' },
    { label: '11', value: '11' },
    { label: '12', value: '12' },
  ];

  const pickImage = async () => {
    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', 'Nous avons besoin de la permission pour accéder à vos photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const base64Image = `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`;
      updateField('photoUrl', base64Image);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!formData.prix || !formData.typeVendeur || !formData.nomVendeur ||
          !formData.telephone || !formData.email || !formData.ville ||
          !formData.adresse || !formData.marque || !formData.modele ||
          !formData.annee || !formData.mois || !formData.kilometrage) {
        Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
        setLoading(false);
        return;
      }

      const voiture = {
        prix: parseFloat(formData.prix),
        typeVendeur: formData.typeVendeur,
        nomVendeur: formData.nomVendeur,
        telephone: formData.telephone,
        email: formData.email,
        ville: formData.ville,
        adresse: formData.adresse,
        marque: formData.marque,
        modele: formData.modele,
        annee: parseInt(formData.annee),
        mois: parseInt(formData.mois),
        kilometrage: parseInt(formData.kilometrage),
        photoUrl: formData.photoUrl,
      };

      await voitureService.createVoiture(voiture);
      Alert.alert('Succès', 'Voiture ajoutée avec succès', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.error('Error creating voiture:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de l\'ajout de la voiture');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof VoitureFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Ajouter une voiture"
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
            <TextInput
              style={[styles.priceValue, { flex: 1 }]}
              value={formData.prix}
              onChangeText={(value) => updateField('prix', value)}
              placeholder="330 000"
              keyboardType="numeric"
            />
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
            value={formData.typeVendeur}
            onValueChange={(value) => updateField('typeVendeur', value)}
            options={typeVendeurOptions}
            placeholder="Professionnel"
          />

          <CustomPicker
            label="Nom du vendeur"
            value={formData.nomVendeur}
            onValueChange={(value) => updateField('nomVendeur', value)}
            options={[
              { label: 'Otoclic', value: 'Otoclic' },
              { label: 'Garage Rahim', value: 'Garage Rahim' },
              { label: 'Auto Plus', value: 'Auto Plus' },
            ]}
            placeholder="Otoclic"
          />

          <CustomInput
            label="Tél"
            value={formData.telephone}
            onChangeText={(value) => updateField('telephone', value)}
            keyboardType="phone-pad"
            placeholder="+212 0661 89 78 66"
          />

          <CustomInput
            label="Email"
            value={formData.email}
            onChangeText={(value) => updateField('email', value)}
            keyboardType="email-address"
            placeholder="contact@otoclic.ma"
            autoCapitalize="none"
          />

          <CustomPicker
            label="Ville"
            value={formData.ville}
            onValueChange={(value) => updateField('ville', value)}
            options={villeOptions}
            placeholder="Casablanca"
          />

          <CustomInput
            label="Adresse"
            value={formData.adresse}
            onChangeText={(value) => updateField('adresse', value)}
            placeholder="BD Zerktouni 101"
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
            value={formData.marque}
            onValueChange={(value) => updateField('marque', value)}
            options={marqueOptions}
            placeholder="Audi"
          />

          <CustomPicker
            label="Modèle"
            value={formData.modele}
            onValueChange={(value) => updateField('modele', value)}
            options={modeleOptions}
            placeholder="A5"
          />

          <CustomPicker
            label="Année de mise en circulation"
            value={formData.annee}
            onValueChange={(value) => updateField('annee', value)}
            options={anneeOptions}
            placeholder="2022"
          />

          <CustomPicker
            label="Mois de mise en circulation"
            value={formData.mois}
            onValueChange={(value) => updateField('mois', value)}
            options={moisOptions}
            placeholder="04"
          />

          <CustomInput
            label="Kilométrage"
            value={formData.kilometrage}
            onChangeText={(value) => updateField('kilometrage', value)}
            keyboardType="numeric"
            placeholder="120 000"
          />

          <CustomPicker
            label="Ville"
            value={formData.ville}
            onValueChange={(value) => updateField('ville', value)}
            options={villeOptions}
            placeholder="Casablanca"
          />

          <View style={styles.photoSection}>
            <Text style={styles.photoLabel}>Photo voiture</Text>
            
            {formData.photoUrl ? (
              <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: formData.photoUrl }} style={styles.imagePreview} />
                <TouchableOpacity 
                  style={styles.removeImageButton} 
                  onPress={() => updateField('photoUrl', '')}
                >
                  <Ionicons name="close-circle" size={24} color={COLORS.danger} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.customPhotoButton} onPress={pickImage}>
                <Text style={styles.photoButtonText}>Charger une photo</Text>
                <UploadIcon width={20} height={20} color={COLORS.primary} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <CustomButton
          title="Confirmer"
          onPress={handleSubmit}
          loading={loading}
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
    fontWeight: '300',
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
    fontWeight: '500',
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
    fontWeight: '600',
    lineHeight: 24,
    color: COLORS.text,
    flex: 1,
  },
  photoSection: {
    marginTop: SPACING.md,
  },
  photoLabel: {
    fontSize: 14,
    fontWeight: '300',
    color: COLORS.black,
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  customPhotoButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  photoButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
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
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
  },
  confirmButton: {
    // marginTop: SPACING.lg,
  },
});
