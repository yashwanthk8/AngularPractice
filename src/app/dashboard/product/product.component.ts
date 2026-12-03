import { Component, inject } from '@angular/core';
import {CartcountService} from '../../services/cartcount.service';
@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
private cartService=inject(CartcountService);
addToCart(){
  this.cartService.addToCart();
}
removeFromCart(){
  this.cartService.removeFromCart();
}
}
