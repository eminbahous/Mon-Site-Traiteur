import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
})
export class ProductCardComponent {
  @Input() product!: {
    name: string;
    description: string;
    image: string;
    price?: number;
    hidePrice?: boolean;
    unitText?: string;
  };
  @Input() hidePrice!: boolean;
}
