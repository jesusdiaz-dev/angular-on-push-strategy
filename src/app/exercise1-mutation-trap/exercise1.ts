import { Component } from '@angular/core';
import { Exercise1ChildComponent } from './exercise1-child';

@Component({
  selector: 'app-ex1',
  imports: [Exercise1ChildComponent],
  styles: [`
    section { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .row { display: flex; gap: 24px; margin-top: 16px; flex-wrap: wrap; }
    .col { flex: 1; min-width: 220px; padding: 12px; background: #f8f9fa; border-radius: 6px; }
    button { padding: 6px 14px; margin-bottom: 8px; cursor: pointer; }
  `],
  template: `
    <section>
      <h2>1. Mutation Trap</h2>
      <p>
        Parent holds a <code>user</code> object and passes it to an <b>OnPush</b> child via <code>@Input</code>.
        Mutating a property keeps the same reference — OnPush sees no change and skips the child.
        Fix: replace the object with the spread operator to create a new reference.
      </p>

      <div class="row">
        <div class="col">
          <h3>❌ Broken: mutate property</h3>
          <p>Parent JS value: <b>{{ brokenUser.name }}</b></p>
          <button (click)="mutateBroken()">Mutate name</button>
          <app-ex1-child [user]="brokenUser" label="broken" />
          <small>⚠️ Child view stuck — same object reference</small>
        </div>

        <div class="col">
          <h3>✅ Fixed: spread → new reference</h3>
          <p>Parent JS value: <b>{{ fixedUser.name }}</b></p>
          <button (click)="mutateFixed()">Replace object</button>
          <app-ex1-child [user]="fixedUser" label="fixed" />
          <small>✅ Child view updates — new reference detected by OnPush</small>
        </div>
      </div>
    </section>
  `
})
export class Exercise1Component {
  brokenUser = { name: 'Alice' };
  fixedUser = { name: 'Alice' };

  mutateBroken() {
    // ❌ Same object reference — OnPush child won't re-render
    this.brokenUser.name = this.brokenUser.name === 'Alice' ? 'Bob' : 'Alice';
  }

  mutateFixed() {
    // ✅ New object reference — OnPush child detects the @Input change
    this.fixedUser = { ...this.fixedUser, name: this.fixedUser.name === 'Alice' ? 'Bob' : 'Alice' };
  }
}
