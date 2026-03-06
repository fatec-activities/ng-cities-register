import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { City } from './city';

@Component({
  selector: 'app-city-component',
  standalone: false,
  templateUrl: './city-component.html',
  styleUrl: './city-component.css',
})
export class CityComponent {
  formGroupProduct: FormGroup;
  cities: City[] = [];

  constructor(private formBuilder: FormBuilder) {
    this.formGroupProduct = formBuilder.group({
      name: [],
      area: [],
      population: [],
      density: [],
      idh: [],
    });
  }

  registration() {
    this.cities.push(this.formGroupProduct.value);
    this.formGroupProduct.reset();
  }
}

