package com.autocash.controller;

import com.autocash.dto.VoitureDTO;
import com.autocash.service.VoitureService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/voitures")
@CrossOrigin(origins = "*")
public class VoitureController {
    
    @Autowired
    private VoitureService voitureService;
    
    @GetMapping
    public ResponseEntity<List<VoitureDTO>> getAllVoitures() {
        return ResponseEntity.ok(voitureService.getAllVoitures());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<VoitureDTO> getVoitureById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(voitureService.getVoitureById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/reference/{reference}")
    public ResponseEntity<VoitureDTO> getVoitureByReference(@PathVariable String reference) {
        try {
            return ResponseEntity.ok(voitureService.getVoitureByReference(reference));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<VoitureDTO>> searchVoitures(@RequestParam String query) {
        return ResponseEntity.ok(voitureService.searchVoitures(query));
    }
    
    @GetMapping("/statut/{statut}")
    public ResponseEntity<List<VoitureDTO>> getVoituresByStatut(@PathVariable String statut) {
        return ResponseEntity.ok(voitureService.getVoituresByStatut(statut));
    }
    
    @PostMapping
    public ResponseEntity<VoitureDTO> createVoiture(@Valid @RequestBody VoitureDTO voitureDTO) {
        try {
            VoitureDTO created = voitureService.createVoiture(voitureDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<VoitureDTO> updateVoiture(
            @PathVariable Long id, 
            @Valid @RequestBody VoitureDTO voitureDTO) {
        try {
            return ResponseEntity.ok(voitureService.updateVoiture(id, voitureDTO));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVoiture(@PathVariable Long id) {
        try {
            voitureService.deleteVoiture(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
