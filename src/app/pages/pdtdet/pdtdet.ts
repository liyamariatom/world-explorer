import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pdtdet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdtdet.html',
    styleUrl: './pdtdet.css'

})
export class Pdtdet {

  country: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.country = history.state.country;

    console.log(this.country);
  }

}