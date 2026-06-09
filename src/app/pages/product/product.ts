import { ChangeDetectorRef, Component } from '@angular/core';
import { Fakeapi } from '../../fakeapi';
import { Card } from '../../component/card/card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Card, FormsModule],   
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data: any[] = [];
searchText = '';
selectedRegion = '';




  constructor(
    private api: Fakeapi,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit() {
  this.api.getCountries().subscribe({
    next: (res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.log(err);
    }
  });
}
  };

