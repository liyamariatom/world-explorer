import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Fakeapi } from '../../fakeapi';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-pdtdet',
  standalone: true,
  imports: [],
  templateUrl: './pdtdet.html',
  styleUrl: './pdtdet.css'
})
export class Pdtdet {

  country: any = null;

  constructor(
    private route: ActivatedRoute,
    private api: Fakeapi,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit() {
  const code = this.route.snapshot.paramMap.get('code');

  this.api.getCountryByCode(code!).subscribe((res: any) => {
    this.country = Array.isArray(res) ? res[0] : res;
    this.cdr.detectChanges();
  });

}
}

