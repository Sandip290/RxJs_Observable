import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable, Subscription } from 'rxjs';
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);
  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, {initialValue: 0, manualCleanup: true});
  customInterval$ = new Observable((subscriber) => {
    let timeExecuted = 0;
    const interval = setInterval(() => {
      if(timeExecuted > 3){
        clearInterval(interval);
        subscriber.complete();
        return ;
      }
      console.log("emiting new values...");
      subscriber.next({message: 'New value', value: 1});
      timeExecuted++;
    }, 2000)
  });

  // interval = signal(0);
  // doubleInterval = computed(() => this.interval() * 2);
  private destroyRef = inject(DestroyRef)

  ngOnInit(): void {
    // setInterval(() => {
    //   this.interval.update(prevIntervalUpdate => prevIntervalUpdate + 1)
    // }, 1000)
    // const subscription = interval(1000).pipe(
    //   map((val) => val * 2)
    // ).subscribe({
    //   next:(val) => console.log(val),
    //   // complete:() => {}
    // });    

    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // })
    this.customInterval$.subscribe({
        next: (val) => console.log(val),
        complete:  () => console.log('COMPLETED')
        
    })
   const subscription = this.clickCount$.subscribe({
      next : (val) => console.log(`clicked button ${this.clickCount()} times`)
    })

        this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    })
  }

   onClick(){
      this.clickCount.update(prevCount => prevCount + 1)
    }

  constructor() {
      // effect(() => {
      //   console.log(`clicked button ${this.clickCount()} times`);
      // });

      // toObservable(this.clickCount);      
    }

}
