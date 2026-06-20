import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { MessageService } from './message.service';

@Component({
  selector: 'app-ex2-broken',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>❌ Broken</h3>
    <p>Last: <span class="msg">{{ brokenMessage }}</span></p>
    <small><code>subscribe()</code> without <code>markForCheck()</code> — view stays stale</small>
  `
})
export class BrokenPanelComponent implements OnInit, OnDestroy {
  private svc = inject(MessageService);
  private sub = new Subscription();

  // private _cdr = inject(ChangeDetectorRef);

  brokenMessage = '(waiting...)';

  ngOnInit() {
    // ❌ No markForCheck — Angular skips re-render for this OnPush component
    this.sub.add(
      this.svc.messages$.subscribe(msg => {
        this.brokenMessage = msg;
        // this._cdr.markForCheck();
      })
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
