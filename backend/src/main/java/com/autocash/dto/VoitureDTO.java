package com.autocash.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VoitureDTO {
    
    private Long id;
    
    @NotNull(message = "Le prix est obligatoire")
    @Positive(message = "Le prix doit être positif")
    private Double prix;
    
    @NotBlank(message = "Le type de vendeur est obligatoire")
    private String typeVendeur;
    
    @NotBlank(message = "Le nom du vendeur est obligatoire")
    private String nomVendeur;
    
    @NotBlank(message = "Le téléphone est obligatoire")
    @Pattern(regexp = "^\\+?[0-9]{10,15}$", message = "Format de téléphone invalide")
    private String telephone;
    
    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Format d'email invalide")
    private String email;
    
    @NotBlank(message = "La ville est obligatoire")
    private String ville;
    
    @NotBlank(message = "L'adresse est obligatoire")
    private String adresse;
    
    @NotBlank(message = "La marque est obligatoire")
    private String marque;
    
    @NotBlank(message = "Le modèle est obligatoire")
    private String modele;
    
    @NotNull(message = "L'année est obligatoire")
    @Min(value = 1900, message = "L'année doit être supérieure à 1900")
    @Max(value = 2100, message = "L'année doit être inférieure à 2100")
    private Integer annee;
    
    @NotNull(message = "Le mois est obligatoire")
    @Min(value = 1, message = "Le mois doit être entre 1 et 12")
    @Max(value = 12, message = "Le mois doit être entre 1 et 12")
    private Integer mois;
    
    @NotNull(message = "Le kilométrage est obligatoire")
    @PositiveOrZero(message = "Le kilométrage doit être positif ou zéro")
    private Integer kilometrage;
    
    private String photoUrl;
    
    private String statut;
    
    private String reference;
    
    private String dateCreation;
    
    private Integer joursDepuisCreation;
}
