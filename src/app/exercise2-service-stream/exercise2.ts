import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnDestroy, OnInit
} from '@angular/core';
import { Subscription } from 'rxjs';
import { MessageService } from './message.service';
import { BrokenPanelComponent } from './broken-panel.component';

@Component({
  selector: 'app-ex2',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, BrokenPanelComponent],
  styles: [`
    section { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .row { display: flex; gap: 16px; margin-top: 16px; flex-wrap: wrap; }
    .col { flex: 1; min-width: 200px; padding: 12px; background: #f8f9fa; border-radius: 6px; }
    button { padding: 6px 14px; margin-bottom: 12px; cursor: pointer; }
    .msg { font-weight: bold; color: #0d6efd; }
  `],
  template: `
    <section>
      <h2>2. Service Stream Without async pipe</h2>
      <p>
        An OnPush component subscribes to a <code>Subject</code> manually and updates a property.
        Without <code>markForCheck()</code>, the view is stale. Fix A: add <code>markForCheck()</code>.
        Fix B (best): use the <code>async</code> pipe — it calls <code>markForCheck()</code> internally.
      </p>

      <button (click)="sendMessage()">Send message via service</button>

      <div class="row">
        <div class="col">
          <app-ex2-broken />
        </div>

        <div class="col">
          <h3>✅ Fixed A: markForCheck</h3>
          <p>Last: <span class="msg">{{ markedMessage }}</span></p>
          <small><code>markForCheck()</code> called inside the subscribe callback</small>
        </div>

        <div class="col">
          <h3>✅ Fixed B: async pipe</h3>
          <p>Last: <span class="msg">{{ messages$ | async }}</span></p>
          <small><code>async</code> pipe handles <code>markForCheck()</code> automatically</small>
        </div>
      </div>
    </section>
  `
})
export class Exercise2Component implements OnInit, OnDestroy {
  private svc = inject(MessageService);
  private cdr = inject(ChangeDetectorRef);
  private sub = new Subscription();

  markedMessage = '(waiting...)';
  messages$ = this.svc.messages$;
  private counter = 0;

  ngOnInit() {
    // ✅ markForCheck schedules a re-check on the next CD cycle
    this.sub.add(
      this.svc.messages$.subscribe(msg => {
        this.markedMessage = msg;
        this.cdr.markForCheck();
      })
    );
  }

  sendMessage() {
    this.counter++;
    this.svc.send(`Message #${this.counter}`);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
