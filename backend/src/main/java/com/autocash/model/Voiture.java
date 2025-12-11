package com.autocash.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "voitures")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Voiture {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String reference;
    
    @Column(nullable = false)
    private Double prix;
    
    @Column(nullable = false)
    private String typeVendeur;
    
    @Column(nullable = false)
    private String nomVendeur;
    
    @Column(nullable = false)
    private String telephone;
    
    @Column(nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String ville;
    
    @Column(nullable = false)
    private String adresse;
    
    @Column(nullable = false)
    private String marque;
    
    @Column(nullable = false)
    private String modele;
    
    @Column(nullable = false)
    private Integer annee;
    
    @Column(nullable = false)
    private Integer mois;
    
    @Column(nullable = false)
    private Integer kilometrage;
    
    @Column(columnDefinition = "TEXT")
    private String photoUrl;
    
    @Column(nullable = false)
    private String statut;
    
    @Column(nullable = false)
    private LocalDateTime dateCreation;
    
    @Column
    private LocalDateTime dateModification;
    
    @PrePersist
    protected void onCreate() {
        if (dateCreation == null) {
            dateCreation = LocalDateTime.now();
        }
        if (reference == null || reference.isEmpty()) {
            reference = "" + System.currentTimeMillis();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        dateModification = LocalDateTime.now();
    }
}
