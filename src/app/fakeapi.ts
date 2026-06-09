import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Fakeapi {

  constructor(private http: HttpClient) {}

  
  getCountries() {
    return this.http.get(
      'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3,maps'
    );
  }

  getCountryByCode(code: string) {
    return this.http.get(
      `https://restcountries.com/v3.1/alpha/${code}`
    );
  }
}