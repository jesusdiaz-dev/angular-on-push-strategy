import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnDestroy, OnInit
} from '@angular/core';
import { Subscription } from 'rxjs';
import { EventBusService } from './event-bus.service';

@Component({
  selector: 'app-ex4-child-fixed',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.box { padding: 12px; background: #d1e7dd; border: 1px solid #198754; border-radius: 6px; }`],
  template: `
    <div class="box">
      <strong>✅ Fixed child (OnPush)</strong>
      <p>Event count: <b>{{ count }}</b></p>
      <small>Subscribes to service + <code>markForCheck()</code></small>
    </div>
  `
})
export class Exercise4ChildFixedComponent implements OnInit, OnDestroy {
  private bus = inject(EventBusService);
  private cdr = inject(ChangeDetectorRef);
  private sub!: Subscription;
  count = 0;

  ngOnInit() {
    this.sub = this.bus.events$.subscribe(() => {
      this.count++;
      this.cdr.markForCheck(); // ✅ Marks this component dirty so Angular re-renders it
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
