import { Injectable } from '@angular/core';
import { IProduct } from '../interfacess/iproduct';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private productsArray: IProduct[] = [
    { id: 1, type: 'Book' },
    { id: 2, type: 'Pen' },
    { id: 3, type: 'Folders' },
    { id: 4, type: 'Staplers' },
  ];

  constructor() {}

  getProducts(): IProduct[] {
    return this.productsArray;
    //http GET if DB
  }
}
