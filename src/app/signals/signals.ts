import { ChangeDetectionStrategy, Component, effect, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
  changeDetection:  ChangeDetectionStrategy.OnPush
})
export class Signals {
  count = signal(0);
  // count1: WritableSignal<number> = signal(0);
  temp = 0;

  constructor(){
    this.count.set(5);
    setTimeout(()=>{
      this.temp = 10;
      this.count.set(15);
      console.log("temp vale", this.temp);
    }, 5000);

    effect(()=>{
      console.log("effect is running", this.count());
    })
  }
  onIncrement(){
    this.count.update((value) => value + 1);
  }

}
