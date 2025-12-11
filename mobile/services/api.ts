import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/config';
import { Voiture } from '../types';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const voitureService = {
  getAllVoitures: async (): Promise<Voiture[]> => {
    const response = await api.get(API_ENDPOINTS.VOITURES);
    return response.data;
  },

  getVoitureById: async (id: number): Promise<Voiture> => {
    const response = await api.get(API_ENDPOINTS.VOITURES_BY_ID(id));
    return response.data;
  },

  createVoiture: async (voiture: Voiture): Promise<Voiture> => {
    const response = await api.post(API_ENDPOINTS.VOITURES, voiture);
    return response.data;
  },

  updateVoiture: async (id: number, voiture: Voiture): Promise<Voiture> => {
    const response = await api.put(API_ENDPOINTS.VOITURES_BY_ID(id), voiture);
    return response.data;
  },

  deleteVoiture: async (id: number): Promise<void> => {
    await api.delete(API_ENDPOINTS.VOITURES_BY_ID(id));
  },

  searchVoitures: async (query: string): Promise<Voiture[]> => {
    const response = await api.get(`${API_ENDPOINTS.VOITURES_SEARCH}?query=${query}`);
    return response.data;
  },

  getVoituresByStatut: async (statut: string): Promise<Voiture[]> => {
    const response = await api.get(API_ENDPOINTS.VOITURES_BY_STATUT(statut));
    return response.data;
  },
};

export default api;
