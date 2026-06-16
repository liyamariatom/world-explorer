import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Card } from '../../component/card/card';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    Card
  ],
  templateUrl: './product.html',
   styleUrl: './product.css'
})
export class Product {

  countries: any[] = [];
  searchText = '';
  selectedRegion = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.http.get<any>(
      'https://countriesnow.space/api/v0.1/countries/capital'
    ).subscribe({

      next: (res) => {

        this.countries = res.data.map((c: any) => ({
          name: {
            common: c.name
          },
          capital: [c.capital || 'N/A'],
          region: 'N/A',
          population: 'N/A',
          cca3: c.iso3 || c.name,
          flags: {
            png: `https://flagcdn.com/w320/${(c.iso2 || '').toLowerCase()}.png`
          }
        }));

        this.cdr.detectChanges();

        console.log('Countries:', this.countries.length);
      },

      error: (err) => {
        console.log(err);
      }
    });
  }
}