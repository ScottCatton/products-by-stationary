import { Component } from '@angular/core';
import { IProduct } from '../../interfacess/iproduct';
import { Products } from '../../services/products';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: IProduct[];
  constructor(productService: Products) {
    this.products = productService.getProducts();
  }
}
