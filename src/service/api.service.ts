import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  apiUrl = "https://localhost:7187/";

  constructor(private http: HttpClient) {}

  createRecord(urlPrefix: string, data: any): Observable<any> {
    const finalUrl = `${this.apiUrl}${urlPrefix}`;
    return this.http.post<any>(finalUrl, data, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

 getRecord(urlPrefix: string): Observable<any> {
  const finalUrl = `${this.apiUrl}${urlPrefix}`;
  return this.http.get<any>(finalUrl, {
    headers: { 'Content-Type': 'application/json' }
  });
}




 updateRecord(urlPrefix: string, data: any): Observable<any> {
    const finalUrl = `${this.apiUrl}${urlPrefix}`;
    return this.http.post<any>(finalUrl, data, {
      headers: { 'Content-Type': 'application/json' }
    });
  }


 CreatePosrRequestUnAuthorized(urlPrefix: string, data: any): Observable<any> {
    const finalUrl = `${this.apiUrl}${urlPrefix}`;
    return this.http.post<any>(finalUrl, data, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

}
