import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {Product} from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ApiProductService {

  public getProducts(): Observable<Product[]> {
    return new Observable<Product[]>(observer => {
      observer.next([
        {
          name: 'M4A1',
          image: 'assets/img/m4a1.jpg',
          description: 'The M4A1 is a fully automatic assault rifle that is commonly used in the US military.',
          price: 30,
          fps: 400,
          inStock: true,
          new: false,
          onSale: false,
          category: 'Assault Rifle',
          brand: 'Colt'
        },
        {
          name: 'AK-47',
          image: 'assets/img/ak47.jpg',
          description: 'The AK-47 is a fully automatic assault rifle that is commonly used in the Russian military.',
          price: 300,
          fps: 350,
          inStock: true,
          new: false,
          onSale: true,
          category: 'Assault Rifle',
          brand: 'Kalashnikov'
        },
        {
          name: 'M16',
          image: 'assets/img/m16.jpg',
          description: 'The M16 is a fully automatic assault rifle that is commonly used in the US military.',
          price: 30,
          fps: 375,
          inStock: false,
          new: false,
          onSale: false,
          category: 'Assault Rifle',
          brand: 'Colt'
        }
      ]);
      observer.complete();
    })
  }
}
