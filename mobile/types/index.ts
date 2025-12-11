export interface Voiture {
  id?: number;
  reference?: string;
  prix: number;
  typeVendeur: string;
  nomVendeur: string;
  telephone: string;
  email: string;
  ville: string;
  adresse: string;
  marque: string;
  modele: string;
  annee: number;
  mois: number;
  kilometrage: number;
  photoUrl?: string;
  statut?: string;
  dateCreation?: string;
  joursDepuisCreation?: number;
}

export interface VoitureFormData {
  prix: string;
  typeVendeur: string;
  nomVendeur: string;
  telephone: string;
  email: string;
  ville: string;
  adresse: string;
  marque: string;
  modele: string;
  annee: string;
  mois: string;
  kilometrage: string;
  photoUrl?: string;
}
