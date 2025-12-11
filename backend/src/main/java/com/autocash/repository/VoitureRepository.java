package com.autocash.repository;

import com.autocash.model.Voiture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface VoitureRepository extends JpaRepository<Voiture, Long> {
    
    Optional<Voiture> findByReference(String reference);
    
    List<Voiture> findByStatut(String statut);
    
    List<Voiture> findByMarque(String marque);
    
    List<Voiture> findByVille(String ville);
    
    List<Voiture> findByNomVendeur(String nomVendeur);
    
    List<Voiture> findByMarqueContainingIgnoreCaseOrModeleContainingIgnoreCase(
        String marque, String modele
    );
}
