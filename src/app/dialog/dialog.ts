import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog',
  template: `
    <h2>Payment App</h2>

    <div *ngFor="let item of data.cart">
      {{ item.name }} -
      Qty: {{ item.quantity }} -
      ₹{{ item.price }}
    </div>

    <p>
      Total: ₹{{ getTotal() }}
    </p>
  `
})
export class Dialog {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  getTotal(): number {
    return this.data.cart.reduce(
      (sum: number, item: any) => sum + item.price,
      0
    );
  }
}