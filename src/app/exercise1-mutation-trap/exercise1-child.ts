import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-ex1-child',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`.box { padding: 12px; background: #fff3cd; border: 1px solid #ffc107; border-radius: 6px; margin-top: 8px; }`],
  template: `
    <div class="box">
      <strong>OnPush child — {{ label }}</strong>
      <p>Name in view: <b>{{ user.name }}</b></p>
    </div>
  `
})
// Componente hijo usado desde exercise1
export class Exercise1ChildComponent {
  @Input() user!: { name: string };
  @Input() label = '';
}
