import { Component, OnInit, signal } from '@angular/core';
import { FoodlistDetails } from '../../service/foodlistdetails';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Foodfilterdetails } from '../../service/foodfilterdetails';
import { ThemeService } from '../../service/theme-service';
import { Dialog } from '../dialog/dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-foodlist',
  imports: [CommonModule,FormsModule],
  templateUrl: './foodlist.html',
  styleUrl: './foodlist.scss',
})
export class Foodlist implements OnInit {
  food = signal<any[]>([]);
  foodItem : string = '';
  foodList = signal<any[]>([]);
  choosedItem: string = '';
  loading = true;

  constructor(private foodlist: FoodlistDetails, private foodService : Foodfilterdetails, public themeService : ThemeService,
    private dialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.foodlist.getFoodList().subscribe({
      next: (data: any) => {
        this.food.set(data.meals);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
      }
    });
    this.themeService.loadTheme();
  }
  onSubmit(category: string) {
    this.foodService.filterDetails(category).subscribe(response => {
      console.log("filter list :", response)
      this.foodList.set(response.meals);
      console.log("filter list :", this.foodList)

    });
  }

checkprice(choosed: string) {
  console.log("choosed item:", choosed)
}

 toggleTheme() {
    this.themeService.toggleTheme();
  }

  cart: { name: string; price: number; quantity: number }[] = [];

  quantity : number = 1;

  priceMap: Record<string, number> = {
  'Padron peppers': 100,
  'Fasoliyyeh Bi Z-Zayt (Syrian Green Beans with Olive Oil)': 150,
  'Red onion pickle': 200,
  'Roast fennel and aubergine paella': 250,
  'Vegan banh mi': 300,
  'Vegan Chocolate Cake': 320,
  'Vegan Lasagna': 350
};

getPrice(foodName: string): number | null {
  return this.priceMap[foodName] ?? null;
}

AddtoCart() {
  if (!this.choosedItem || this.quantity <= 0) {
    return;
  }

  const unitPrice = this.getPrice(this.choosedItem) ?? 0;

  this.cart.push({
    name: this.choosedItem,
    quantity: this.quantity,
    price: unitPrice * this.quantity
  });

  console.log(this.cart);

  // Reset quantity
  this.quantity = 1;
}
ClicktoPay() {
  this.dialog.open(Dialog, {
    width: '400px',
    data: {
      cart: this.cart
    }
  });
}
}
