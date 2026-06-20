import { ChangeDetectionStrategy, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { EventBusService } from './event-bus.service';

@Component({
  selector: 'app-ex4-child-broken',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.box { padding: 12px; background: #f8d7da; border: 1px solid #dc3545; border-radius: 6px; }`],
  template: `
    <div class="box">
      <strong>❌ Broken child (OnPush)</strong>
      <p>Event count: <b>{{ count }}</b></p>
      <small>Subscribes to service — no <code>markForCheck()</code></small>
    </div>
  `
})
export class Exercise4ChildBrokenComponent implements OnInit, OnDestroy {
  private bus = inject(EventBusService);
  private sub!: Subscription;
  count = 0;

  ngOnInit() {
    this.sub = this.bus.events$.subscribe(() => {
      this.count++;
      // ❌ count changed in JS but Angular won't re-render — no @Input change, no internal event
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
