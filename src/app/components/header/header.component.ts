import { Component, inject } from '@angular/core';
import { CartcountService } from '../../services/cartcount.service';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [AsyncPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

    private cartService=inject(CartcountService);
    cartCount$ = this.cartService.cartCount$;

}
