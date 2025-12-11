package com.autocash.config;

import com.autocash.model.Voiture;
import com.autocash.repository.VoitureRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.util.StreamUtils;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Base64;

@Configuration
public class DataInitializer {
    
    @Bean
    CommandLineRunner initDatabase(VoitureRepository repository) {
        return args -> {
            Voiture voiture1 = new Voiture();
            voiture1.setReference("0312665");
            voiture1.setPrix(185000.0);
            voiture1.setTypeVendeur("Professionnel");
            voiture1.setNomVendeur("Garage Rahim");
            voiture1.setTelephone("+212661897866");
            voiture1.setEmail("contact@garagerahim.ma");
            voiture1.setVille("Casablanca");
            voiture1.setAdresse("Boulevard Zerktouni 101");
            voiture1.setMarque("Hyundai");
            voiture1.setModele("i20");
            voiture1.setAnnee(2020);
            voiture1.setMois(3);
            voiture1.setKilometrage(45000);
            voiture1.setStatut("Publiée");
            voiture1.setDateCreation(LocalDateTime.now().minusDays(20));
            voiture1.setPhotoUrl(getImageAsBase64("Image1.png"));
            
            Voiture voiture2 = new Voiture();
            voiture2.setReference("0312666");
            voiture2.setPrix(185000.0);
            voiture2.setTypeVendeur("Professionnel");
            voiture2.setNomVendeur("Otoclic");
            voiture2.setTelephone("+212661897866");
            voiture2.setEmail("contact@otoclic.ma");
            voiture2.setVille("Casablanca");
            voiture2.setAdresse("Avenue Hassan II");
            voiture2.setMarque("Dacia");
            voiture2.setModele("Sandero");
            voiture2.setAnnee(2021);
            voiture2.setMois(5);
            voiture2.setKilometrage(35000);
            voiture2.setStatut("Publiée");
            voiture2.setDateCreation(LocalDateTime.now().minusDays(20));
            voiture2.setPhotoUrl(getImageAsBase64("Image2.png"));
            
            Voiture voiture3 = new Voiture();
            voiture3.setReference("0312667");
            voiture3.setPrix(185000.0);
            voiture3.setTypeVendeur("Particulier");
            voiture3.setNomVendeur("Yassine Bentoleb");
            voiture3.setTelephone("+212661897866");
            voiture3.setEmail("yassine.b@gmail.com");
            voiture3.setVille("Fes");
            voiture3.setAdresse("Rue Mohammed V");
            voiture3.setMarque("Kia");
            voiture3.setModele("Picanto");
            voiture3.setAnnee(2019);
            voiture3.setMois(8);
            voiture3.setKilometrage(55000);
            voiture3.setStatut("Expertise");
            voiture3.setDateCreation(LocalDateTime.now().minusDays(20));
            voiture3.setPhotoUrl(getImageAsBase64("Image3.png"));
            
            Voiture voiture4 = new Voiture();
            voiture4.setReference("0312668");
            voiture4.setPrix(185000.0);
            voiture4.setTypeVendeur("Particulier");
            voiture4.setNomVendeur("Driss Mechkour");
            voiture4.setTelephone("+212661897866");
            voiture4.setEmail("driss.m@gmail.com");
            voiture4.setVille("Casablanca");
            voiture4.setAdresse("Boulevard Anfa");
            voiture4.setMarque("Porsche");
            voiture4.setModele("Cayman 2");
            voiture4.setAnnee(2022);
            voiture4.setMois(4);
            voiture4.setKilometrage(15000);
            voiture4.setStatut("Publiée");
            voiture4.setDateCreation(LocalDateTime.now().minusDays(20));
            voiture4.setPhotoUrl(getImageAsBase64("Image4.png"));
            
            repository.saveAll(Arrays.asList(voiture1, voiture2, voiture3, voiture4));
        };
    }

    private String getImageAsBase64(String imageName) {
        try {
            ClassPathResource resource = new ClassPathResource(imageName);
            byte[] imageBytes = StreamUtils.copyToByteArray(resource.getInputStream());
            return "data:image/png;base64," + Base64.getEncoder().encodeToString(imageBytes);
        } catch (Exception e) {
            System.err.println("Could not load image: " + imageName);
            e.printStackTrace();
            return null;
        }
    }
}
