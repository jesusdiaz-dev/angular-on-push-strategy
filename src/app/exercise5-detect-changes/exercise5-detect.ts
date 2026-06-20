import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';

@Component({
  selector: 'app-ex5-detect',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.box { padding: 14px; background: #fff3cd; border: 1px solid #ffc107; border-radius: 6px; height: 100%; box-sizing: border-box; }`],
  template: `
    <div class="box">
      <strong>detectChanges()</strong>
      <p>Status: <b>{{ status }}</b></p>
      <p>Set at: <b>{{ setAt }}</b></p>
      <hr>
      <small>
        Runs CD <em>synchronously right now</em> on this component and its children.<br><br>
        ⚠️ In dev mode, can throw <code>ExpressionChangedAfterItHasBeenCheckedError</code>
        if called in <code>ngAfterViewInit</code> and a parent-bound expression changed.
        Safe when used carefully — mostly for testing or forced immediate renders.
      </small>
    </div>
  `
})
export class Exercise5DetectComponent implements AfterViewInit {
  private cdr = inject(ChangeDetectorRef);

  status = 'initializing...';
  setAt = '';

  ngAfterViewInit() {
    // Simulate data arriving after view init (e.g. a sync service call)
    this.status = 'ready';
    this.setAt = new Date().toLocaleTimeString();

    // Forces CD synchronously RIGHT NOW — view is updated before the browser paint
    // Risky in ngAfterViewInit: if parent bound to this component's data already ran
    // its check pass, Angular will throw ExpressionChangedAfterItHasBeenCheckedError
    this.cdr.detectChanges();
  }
}
