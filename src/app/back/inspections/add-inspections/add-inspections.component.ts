import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { InspectionsService } from '../data-access/inspections.service'; // Assurez-vous que ce service est correctement importé
import { IncidentService } from '../../incident/data-access/incident.service'; // Assurez-vous que le service Incidents est importé

@Component({
  selector: 'app-add-inspections',
  templateUrl: './add-inspections.component.html',
  styleUrls: ['./add-inspections.component.scss']
})
export class AddInspectionsComponent implements OnInit {

  addInspectionForm!: FormGroup;
  incidentId!: number;

  constructor(
    private fb: FormBuilder,
    private inspectionService: InspectionsService,
    private incidentsService: IncidentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID de l'incident à partir de l'URL
    this.incidentId = this.route.snapshot.params['id']; // Conversion en number
    console.log('Incident ID:', this.incidentId);

    // Initialiser le formulaire
    this.addInspectionForm = this.fb.group({
      responsable: ['', [Validators.required, Validators.minLength(3)]],
      objet: ['', [Validators.required]],
      dateInspection: ['', [Validators.required]],
      resultat: ['', [Validators.required]]
    });
  }
  backToList(): void {
    history.back();
  }

  // Méthode pour soumettre le formulaire
  onSubmit(): void {
    if (this.addInspectionForm.valid) {
      const inspectionData = this.addInspectionForm.value;
      this.inspectionService.createInspection( this.incidentId,inspectionData).subscribe(
        () => {
          // Rediriger vers la liste des inspections après l'ajout
          this.router.navigate(['/inspections/listinsp', this.incidentId]);
        },
        (error) => {
          console.error('Erreur lors de l\'ajout de l\'inspection', error);
        }
      );
    }
  }

  // Méthode pour vérifier si un champ est valide
  get f() {
    return this.addInspectionForm.controls;
  }
}
