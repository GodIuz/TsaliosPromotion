import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})

export class AdsService {
    private apiUrl = 'https://localhost:7098/Listings';
    private http = inject(HttpClient);

    getMotorcycleAds() {
       return this.http.get<any[]>(`${this.apiUrl}/motorcycles`);
    }

    getCarAds() {
       return this.http.get<any[]>(`${this.apiUrl}/cars`);
    }

    getRealEstateAds() {
       return this.http.get<any[]>(`${this.apiUrl}/real-estate`);
    }

    getRentalAds() {
        return this.http.get<any[]>(`${this.apiUrl}/rentals`);
    }

    getMotorcycleById(id: number): Observable<any> {
        return this.http.get<any>(`https://localhost:7098/Listings/motorcycles/${id}`);
    }

    getCarById(id: number): Observable<any> {
        return this.http.get<any>(`https://localhost:7098/Listings/cars/${id}`);
    }
}