import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment'; // Si vous utilisez un fichier environment pour la configuration de l'URL du backend

@Injectable({
  providedIn: 'root'
})
export class InspectionsService {

  // Utilisation d'une URL bien formatée et ajout d'une variable d'environnement pour plus de flexibilité
  private apiUrl = 'http://localhost:8080/inspections'; // Assurez-vous que l'URL est correcte dans l'environnement

  constructor(private http: HttpClient) { }

  // 🔹 Récupérer toutes les inspections
  getAllInspections(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 🔹 Récupérer une inspection par ID
  getInspectionById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Récupérer les inspections par IncidentId
  getInspectionsByIncidentId(incidentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/incidents/${incidentId}/inspections`);
  }

  // 🔹 Ajouter une nouvelle inspection
  createInspection(incidentId: number, inspection: any): Observable<any> {
    // Envoi de l'ID de l'incident dans l'URL et des données de l'inspection dans le body
    return this.http.post<any>(`${this.apiUrl}/create/${incidentId}`, inspection);
  }

  // 🔹 Modifier une inspection par son ID
  updateInspection(id: number, inspection: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, inspection);
  }

  // 🔹 Supprimer une inspection par son ID
  deleteInspection(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
