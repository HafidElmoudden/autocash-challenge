import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/config';
import { Voiture } from '../types';
import CarFrontIcon from '../assets/car-front.svg';
import ReferenceIcon from '../assets/reference.svg';
import ProfessionalIcon from '../assets/professional.svg';
import ParticulierIcon from '../assets/particulier.svg';
import MapPinnedIcon from '../assets/map-pinned.svg';
import CalendarIcon from '../assets/calendar.svg';

interface VoitureCardProps {
  voiture: Voiture;
  onPress?: () => void;
}

const VoitureCard: React.FC<VoitureCardProps> = ({ voiture, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>{voiture.prix.toLocaleString()} DH</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.imageContainer}>
          {voiture.photoUrl ? (
            <Image
              source={{ uri: voiture.photoUrl }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.image, styles.placeholderImage]}>
              <CarFrontIcon width={40} height={40} color={COLORS.gray400} />
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <ReferenceIcon width={10} height={10} color={COLORS.primary} />
            </View>
            <Text style={styles.reference}>Réf : {voiture.reference || '000000'}</Text>
          </View>

          <Text style={styles.title} numberOfLines={1}>{voiture.marque} {voiture.modele}</Text>

          <View style={styles.sellerRow}>
            <View style={styles.sellerInfo}>
              <View style={styles.sellerIconBg}>
                <View style={styles.sellerIconInner}>
                  {voiture.typeVendeur === 'Professionnel' ? (
                    <ProfessionalIcon width={8} height={8} color={COLORS.white} />
                  ) : (
                    <ParticulierIcon width={8} height={8} color={COLORS.white} />
                  )}
                </View>
              </View>
              <Text style={styles.sellerName} numberOfLines={1}>{voiture.nomVendeur}</Text>
            </View>
            
            <View style={styles.locationInfo}>
              <MapPinnedIcon width={12} height={12} color={COLORS.gray500} />
              <Text style={styles.locationText}>{voiture.ville}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View style={styles.dateInfo}>
          <CalendarIcon width={14} height={14} color={COLORS.primary} />
          <Text style={styles.dateText}>Depuis {voiture.joursDepuisCreation || 0}J</Text>
        </View>
        
        <View style={[
          styles.statusBadge,
          voiture.statut === 'Expertise' && styles.statusBadgeExpertise
        ]}>
          <Text style={[
            styles.statusText,
            voiture.statut === 'Expertise' && styles.statusTextExpertise
          ]}>{voiture.statut || 'Publiée'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    marginBottom: SPACING.md,
    padding: 10,
    position: 'relative',
    shadowColor: '#C5C5C5',
    shadowOffset: { width: 0, height: 4.5 },
    shadowOpacity: 0.25,
    shadowRadius: 54,
    elevation: 5,
  },
  priceTag: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 20,
    zIndex: 10,
  },
  priceText: {
    color: '#f6f7f9',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.23,
  },
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  imageContainer: {
    width: 100,
    height: 75,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingRight: 90,
  },
  iconBox: {
    width: 14,
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reference: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.primary,
    letterSpacing: 0.25,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.black,
    lineHeight: 17,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    minWidth: 0,
  },
  sellerIconBg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(16,16,16,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  sellerIconInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellerName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.gray500,
    letterSpacing: 0.2,
    flex: 1,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.gray500,
    letterSpacing: 0.2,
  },
  divider: {
    height: 1,
    backgroundColor: '#eceef2',
    width: '100%',
    marginTop: 8,
    marginBottom: 6,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.gray400,
    letterSpacing: 0.25,
  },
  statusBadge: {
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  statusText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: '700',
  },
  statusBadgeExpertise: {
    backgroundColor: COLORS.purple50,
    borderColor: COLORS.purple500,
  },
  statusTextExpertise: {
    color: COLORS.purple500,
  },
});

export default VoitureCard;
