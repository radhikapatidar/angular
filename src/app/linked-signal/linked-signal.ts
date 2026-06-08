import { Component, computed, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.css',
})
export class LinkedSignal {
  quantitySignal = signal(0);
  price = 10;
  total = computed(() =>{
    return this.quantitySignal() * this.price;
  });
  total1 = linkedSignal(() =>{
    return this.quantitySignal() * this.price;
  });
  total2 = linkedSignal({
    source: this.quantitySignal,
    computation: () => this.quantitySignal() * this.price,
  });
  calculate(){
    this.quantitySignal.set(this.quantitySignal() + 1);
  }

}
