import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartcountService {
  private cartCountSubject= new BehaviorSubject<number>(1);
  cartCount$=this.cartCountSubject.asObservable();
  addToCart(){
    const currentCount = this.cartCountSubject.value;
    this.cartCountSubject.next(currentCount + 1);
  }
  removeFromCart(){
    const currentCount = this.cartCountSubject.value;
    if (currentCount > 0) {
      this.cartCountSubject.next(currentCount - 1);
    }
  }

  constructor() { }
}
