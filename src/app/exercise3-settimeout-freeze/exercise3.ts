import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';

@Component({
  selector: 'app-ex3',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    section { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .row { display: flex; gap: 24px; margin-top: 16px; flex-wrap: wrap; }
    .col { flex: 1; min-width: 220px; padding: 12px; background: #f8f9fa; border-radius: 6px; }
    button { padding: 6px 14px; margin-bottom: 8px; cursor: pointer; }
    .counter { font-size: 2.5rem; font-weight: bold; text-align: center; margin: 12px 0; }
  `],
  template: `
    <section>
      <h2>3. setTimeout Freeze</h2>
      <p>
        Updating state inside <code>setTimeout</code> happens outside Angular's synchronous zone check for OnPush.
        Zone.js triggers a global CD pass, but OnPush components are skipped unless marked dirty.
        Fix: call <code>markForCheck()</code> inside the callback.
      </p>
      <small>Click a button, then wait 1 second to see the difference.</small>

      <div class="row">
        <div class="col">
          <h3>❌ Broken</h3>
          <div class="counter">{{ brokenCounter }}</div>
          <button (click)="incrementBroken()">Increment (broken)</button>
          <br><small>View frozen — <code>setTimeout</code> without <code>markForCheck()</code></small>
        </div>

        <div class="col">
          <h3>✅ Fixed</h3>
          <div class="counter">{{ fixedCounter }}</div>
          <button (click)="incrementFixed()">Increment (fixed)</button>
          <br><small>View updates — <code>markForCheck()</code> inside <code>setTimeout</code></small>
        </div>
      </div>
    </section>
  `
})
export class Exercise3Component {
  private cdr = inject(ChangeDetectorRef);

  brokenCounter = 0;
  fixedCounter = 0;

  incrementBroken() {
    setTimeout(() => {
      this.brokenCounter++;
      // ❌ Zone triggers a global CD pass, but OnPush skips this component — no event, no dirty flag
      console.log('brokenCounter (JS):', this.brokenCounter, '— view still shows old value');
    }, 1000);
  }

  incrementFixed() {
    setTimeout(() => {
      this.fixedCounter++;
      this.cdr.markForCheck(); // ✅ Marks this component dirty → Angular re-checks on next CD cycle
    }, 1000);
  }
}
