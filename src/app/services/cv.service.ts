import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {CVResponseDTO, CVSkillDTO} from '../models/cv-skill-dto';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = 'http://localhost:8081/api/cv';
  constructor(private http: HttpClient) { }

  extractSkills(file: File): Observable<CVResponseDTO> {
    const formData = new FormData();
    formData.append('file', file); // 'file' doit correspondre exactement au @RequestParam("file") de ton Java
    return this.http.post<CVResponseDTO>(`${this.apiUrl}/extract`, formData);
  }

  saveSkills(userId: number, skills: CVSkillDTO[]): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/user/${userId}/save`, skills);
  }
}
