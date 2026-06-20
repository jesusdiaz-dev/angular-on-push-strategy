import { Component, inject } from '@angular/core';
import { EventBusService } from './event-bus.service';
import { Exercise4ChildBrokenComponent } from './exercise4-child-broken';
import { Exercise4ChildFixedComponent } from './exercise4-child-fixed';

@Component({
  selector: 'app-ex4',
  imports: [Exercise4ChildBrokenComponent, Exercise4ChildFixedComponent],
  styles: [`
    section { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .row { display: flex; gap: 24px; margin-top: 16px; flex-wrap: wrap; }
    button { padding: 6px 14px; margin-bottom: 12px; cursor: pointer; }
  `],
  template: `
    <section>
      <h2>4. Parent Event, No @Input</h2>
      <p>
        The parent fires an event via a shared service. Both OnPush children subscribe to it.
        There is no <code>@Input</code> change — so Angular has no reason to re-check the children.
        Fix: call <code>markForCheck()</code> inside the subscription in the child.
      </p>

      <button (click)="fireEvent()">Fire event from parent</button>
      <small> — watch which child updates its count</small>

      <div class="row">
        <app-ex4-child-broken />
        <app-ex4-child-fixed />
      </div>
    </section>
  `
})
export class Exercise4Component {
  private bus = inject(EventBusService);

  fireEvent() {
    this.bus.emit('click');
  }
}
