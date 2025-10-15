import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InspectionsService } from '../data-access/inspections.service';

@Component({
  selector: 'app-manage-inspection',
  templateUrl: './manage-inspection.component.html',
  styleUrls: ['./manage-inspection.component.scss']
})
export class ManageInspectionComponent implements OnInit {

  editInspectionForm!: FormGroup;
  inspectionId!: number;
  inspectionData: any;

  constructor(
    private fb: FormBuilder,
    private inspectionService: InspectionsService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Récupérer l'ID de l'inspection depuis l'URL
    this.inspectionId = this.route.snapshot.params['id'];
    
    // Initialiser le formulaire avec des champs vides
    this.editInspectionForm = this.fb.group({
      responsable: ['', [Validators.required, Validators.minLength(3)]],
      objet: ['', [Validators.required]],
      dateInspection: ['', [Validators.required]],
      resultat: ['', [Validators.required]]
    });

    // Charger les données de l'inspection à partir de l'API
    this.inspectionService.getInspectionById(this.inspectionId).subscribe((data: any) => {
      this.inspectionData = data;

      // Remplir le formulaire avec les données récupérées
      this.editInspectionForm.patchValue({
        responsable: this.inspectionData.responsable,
        objet: this.inspectionData.objet,
        dateInspection: this.inspectionData.dateInspection,
        resultat: this.inspectionData.resultat
      });
    });
  }
  backToList(): void {
    history.back();
  }
  onSubmit(): void {
    if (this.editInspectionForm.valid) {
      // Préparer les données de l'inspection à mettre à jour
      const updatedInspection: any = this.editInspectionForm.value;

      // Mettre à jour l'inspection via le service
      this.inspectionService.updateInspection(this.inspectionId, updatedInspection).subscribe(
        (response) => {
          console.log('Inspection mise à jour avec succès', response);
          // Rediriger vers la liste des inspections
          history.back();
        },
        (error) => {
          console.error('Erreur lors de la mise à jour de l\'inspection', error);
        }
      );
    }
  }

  get f() {
    return this.editInspectionForm.controls;
  }
}
