package com.autocash.service;

import com.autocash.dto.VoitureDTO;
import com.autocash.model.Voiture;
import com.autocash.repository.VoitureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class VoitureService {
    
    @Autowired
    private VoitureRepository voitureRepository;
    
    public List<VoitureDTO> getAllVoitures() {
        return voitureRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public VoitureDTO getVoitureById(Long id) {
        Voiture voiture = voitureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voiture non trouvée avec l'id: " + id));
        return convertToDTO(voiture);
    }
    
    public VoitureDTO getVoitureByReference(String reference) {
        Voiture voiture = voitureRepository.findByReference(reference)
                .orElseThrow(() -> new RuntimeException("Voiture non trouvée avec la référence: " + reference));
        return convertToDTO(voiture);
    }
    
    public VoitureDTO createVoiture(VoitureDTO voitureDTO) {
        Voiture voiture = convertToEntity(voitureDTO);
        if (voiture.getStatut() == null || voiture.getStatut().isEmpty()) {
            voiture.setStatut("Publiée");
        }
        Voiture savedVoiture = voitureRepository.save(voiture);
        return convertToDTO(savedVoiture);
    }
    
    public VoitureDTO updateVoiture(Long id, VoitureDTO voitureDTO) {
        Voiture existingVoiture = voitureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voiture non trouvée avec l'id: " + id));
        
        updateEntityFromDTO(existingVoiture, voitureDTO);
        Voiture updatedVoiture = voitureRepository.save(existingVoiture);
        return convertToDTO(updatedVoiture);
    }
    
    public void deleteVoiture(Long id) {
        if (!voitureRepository.existsById(id)) {
            throw new RuntimeException("Voiture non trouvée avec l'id: " + id);
        }
        voitureRepository.deleteById(id);
    }
    
    public List<VoitureDTO> searchVoitures(String query) {
        return voitureRepository
                .findByMarqueContainingIgnoreCaseOrModeleContainingIgnoreCase(query, query)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<VoitureDTO> getVoituresByStatut(String statut) {
        return voitureRepository.findByStatut(statut).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private VoitureDTO convertToDTO(Voiture voiture) {
        VoitureDTO dto = new VoitureDTO();
        dto.setId(voiture.getId());
        dto.setReference(voiture.getReference());
        dto.setPrix(voiture.getPrix());
        dto.setTypeVendeur(voiture.getTypeVendeur());
        dto.setNomVendeur(voiture.getNomVendeur());
        dto.setTelephone(voiture.getTelephone());
        dto.setEmail(voiture.getEmail());
        dto.setVille(voiture.getVille());
        dto.setAdresse(voiture.getAdresse());
        dto.setMarque(voiture.getMarque());
        dto.setModele(voiture.getModele());
        dto.setAnnee(voiture.getAnnee());
        dto.setMois(voiture.getMois());
        dto.setKilometrage(voiture.getKilometrage());
        dto.setPhotoUrl(voiture.getPhotoUrl());
        dto.setStatut(voiture.getStatut());
        dto.setDateCreation(voiture.getDateCreation().toString());
        
        long daysSinceCreation = ChronoUnit.DAYS.between(
            voiture.getDateCreation().toLocalDate(), 
            LocalDateTime.now().toLocalDate()
        );
        dto.setJoursDepuisCreation((int) daysSinceCreation);
        
        return dto;
    }
    
    private Voiture convertToEntity(VoitureDTO dto) {
        Voiture voiture = new Voiture();
        voiture.setPrix(dto.getPrix());
        voiture.setTypeVendeur(dto.getTypeVendeur());
        voiture.setNomVendeur(dto.getNomVendeur());
        voiture.setTelephone(dto.getTelephone());
        voiture.setEmail(dto.getEmail());
        voiture.setVille(dto.getVille());
        voiture.setAdresse(dto.getAdresse());
        voiture.setMarque(dto.getMarque());
        voiture.setModele(dto.getModele());
        voiture.setAnnee(dto.getAnnee());
        voiture.setMois(dto.getMois());
        voiture.setKilometrage(dto.getKilometrage());
        voiture.setPhotoUrl(dto.getPhotoUrl());
        voiture.setStatut(dto.getStatut());
        return voiture;
    }
    
    private void updateEntityFromDTO(Voiture voiture, VoitureDTO dto) {
        voiture.setPrix(dto.getPrix());
        voiture.setTypeVendeur(dto.getTypeVendeur());
        voiture.setNomVendeur(dto.getNomVendeur());
        voiture.setTelephone(dto.getTelephone());
        voiture.setEmail(dto.getEmail());
        voiture.setVille(dto.getVille());
        voiture.setAdresse(dto.getAdresse());
        voiture.setMarque(dto.getMarque());
        voiture.setModele(dto.getModele());
        voiture.setAnnee(dto.getAnnee());
        voiture.setMois(dto.getMois());
        voiture.setKilometrage(dto.getKilometrage());
        voiture.setPhotoUrl(dto.getPhotoUrl());
        if (dto.getStatut() != null) {
            voiture.setStatut(dto.getStatut());
        }
    }
}
