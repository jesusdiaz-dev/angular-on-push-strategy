import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';

@Component({
  selector: 'app-ex5-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.box { padding: 14px; background: #d1e7dd; border: 1px solid #198754; border-radius: 6px; height: 100%; box-sizing: border-box; }`],
  template: `
    <div class="box">
      <strong>markForCheck()</strong>
      <p>Status: <b>{{ status }}</b></p>
      <p>Set at: <b>{{ setAt }}</b></p>
      <hr>
      <small>
        Marks this component and its ancestors dirty — Angular re-checks on the <em>next CD cycle</em>.<br><br>
        ✅ Always safe to call from any lifecycle hook, subscription, or async callback.
        Preferred approach for OnPush components — Angular decides when to re-check, never
        causes <code>ExpressionChangedAfterItHasBeenCheckedError</code>.
      </small>
    </div>
  `
})
export class Exercise5MarkComponent implements AfterViewInit {
  private cdr = inject(ChangeDetectorRef);

  status = 'initializing...';
  setAt = '';

  ngAfterViewInit() {
    // Same update as the detectChanges version
    this.status = 'ready';
    this.setAt = new Date().toLocaleTimeString();

    // Deferred: marks the component dirty, Angular re-renders on the NEXT CD cycle
    // Never throws — safe to use from any hook or callback
    this.cdr.markForCheck();
  }
}
