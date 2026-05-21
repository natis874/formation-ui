import { Component } from '@angular/core';
import {CvService} from '../services/cv.service';
import {FormsModule} from '@angular/forms';
import {CVSkillDTO} from '../models/cv-skill-dto';

@Component({
  selector: 'app-cv-dashboard',
  imports: [
    FormsModule
  ],
  templateUrl: './cv-dashboard.component.html',
  standalone: true,
  styleUrl: './cv-dashboard.component.css'
})
export class CvDashboardComponent {
  selectedFile: File | null = null;
  isLoading = false;
  isAnalyzed = false;
  // Onglet actuellement actif sur l'interface
  activeTab: string = 'Technique';
  // Liste complète des catégories demandées
  categories: string[] = ['Technique', 'Outils', 'Méthode', 'Soft skills', 'Langues'];
  // Conteneur pour trier les compétences par catégorie
  skillsByCategory: { [key: string]: Array<CVSkillDTO & { selfLevel?: number }> } = {
    'Technique': [],
    'Outils': [],
    'Méthode': [],
    'Soft skills': [],
    'Langues': []
  };
  constructor(private cvService: CvService) {}
  onFileSelected(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }
  // Étape 1 : Envoi du fichier au backend et répartition par catégorie
  analyzeCV(): void {
    if (!this.selectedFile) return;
    this.isLoading = true;
    this.isAnalyzed = false;
    this.resetCategories();
    this.cvService.extractSkills(this.selectedFile).subscribe({
      next: (response) => {
        // Répartition des compétences dans les bons onglets
        response.skills.forEach(skill => {
          const cat = skill.categoryName;
          if (this.skillsByCategory[cat]) {
            this.skillsByCategory[cat].push({ ...skill, selfLevel: undefined });
          } else {
            // Par sécurité, si l'IA crée une catégorie inconnue, on la met dans Technique
            this.skillsByCategory['Technique'].push({ ...skill, selfLevel: undefined });
          }
        });
        this.isLoading = false;
        this.isAnalyzed = true;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        alert('Erreur lors de l\'analyse du document.');
      }
    });
  }
  changeTab(tabName: string): void {
    this.activeTab = tabName;
  }
  resetCategories(): void {
    this.categories.forEach(cat => this.skillsByCategory[cat] = []);
  }
}
