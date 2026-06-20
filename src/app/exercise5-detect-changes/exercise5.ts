import { Component } from '@angular/core';
import { Exercise5DetectComponent } from './exercise5-detect';
import { Exercise5MarkComponent } from './exercise5-mark';

@Component({
  selector: 'app-ex5',
  imports: [Exercise5DetectComponent, Exercise5MarkComponent],
  styles: [`
    section { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .row { display: flex; gap: 24px; margin-top: 16px; flex-wrap: wrap; }
    .col { flex: 1; min-width: 260px; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 0.9rem; }
    th, td { padding: 8px 12px; border: 1px solid #ddd; text-align: left; }
    th { background: #f8f9fa; }
  `],
  template: `
    <section>
      <h2>5. detectChanges vs markForCheck in ngAfterViewInit</h2>
      <p>
        Both methods update the view after <code>ngAfterViewInit</code>, but the <em>when</em> and
        <em>safety profile</em> differ. Reload the page to see both run on init.
      </p>

      <div class="row">
        <div class="col"><app-ex5-detect /></div>
        <div class="col"><app-ex5-mark /></div>
      </div>

      <table>
        <tr>
          <th></th>
          <th>detectChanges()</th>
          <th>markForCheck()</th>
        </tr>
        <tr>
          <td><b>When</b></td>
          <td>Synchronous — runs CD immediately</td>
          <td>Deferred — next CD cycle</td>
        </tr>
        <tr>
          <td><b>Scope</b></td>
          <td>This component + children (downward)</td>
          <td>This component + all ancestors (upward)</td>
        </tr>
        <tr>
          <td><b>Risk in ngAfterViewInit</b></td>
          <td>Can throw ExpressionChangedAfterItHasBeenCheckedError in dev mode</td>
          <td>Always safe — never causes that error</td>
        </tr>
        <tr>
          <td><b>Use case</b></td>
          <td>Forced immediate render — testing, integration scenarios</td>
          <td>Any async update, lifecycle hooks, subscriptions (preferred)</td>
        </tr>
      </table>
    </section>
  `
})
export class Exercise5Component {}
