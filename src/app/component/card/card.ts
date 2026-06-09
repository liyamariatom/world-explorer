import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterModule],   
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {

  @Input()
  pdtdet: any;

}