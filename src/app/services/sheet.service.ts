import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { sheet } from '../models/sheet.model';

@Injectable({
  providedIn: 'root'
})
export class SheetService {

  private baseUrl = 'https://sheetdb.io/api/v1/bzyrgz9yw7ojf';

  constructor(private http: HttpClient) { }

  createSheet(
    name: string,
    platform: string,
    technology: string,
    link: string,
  ): Observable<sheet> {
    return this.http.post<sheet>(`${this.baseUrl}`, {
      name,
      platform,
      technology,
      link,
    });
  }

  listSheet() {
    return this.http.get(`${this.baseUrl}`);
  }

  deleteSheet(name:string) {
    return this.http.delete(`${this.baseUrl}/name/${encodeURIComponent(name)}`);
  }

  getSheetDataByName(name:string) {
    return this.http.get(`${this.baseUrl}/search?name=${encodeURIComponent(name)}`);
  }

  updateSheet(
  name: string,
    platform: string,
    technology: string,
    link: string,
  ): Observable<sheet> {
    return this.http.put<sheet>(`${this.baseUrl}/name/${encodeURIComponent(name)}`, {
      name,
      platform,
      technology,
      link,
    });
  }
}
