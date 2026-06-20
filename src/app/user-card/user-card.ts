import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-card',
  standalone: true,
  template: `
    <div>
      <h3>Usuario: {{ user.name }}</h3>
      <button (click)="updateNameWithTimeout()">Cambiar Nombre (Mutación)</button>
      <button (click)="updateNameWithTimeout()">Cambiar Nombre (Mutación)</button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush // <--- El "culpable"
})
export class UserCard {
  user = { name: 'Jesus' };

  updateNameWithTimeout() {
    setTimeout(() => {
      // ❌ AQUÍ SÍ FALLA.
      // 1. No es un evento (click) directo de Angular.
      // 2. La referencia de 'user' no cambió.
      // 3. Zone.js disparará un check global, pero al llegar a este componente OnPush,
      //    Angular dirá: "Sus inputs no cambiaron y no hubo eventos internos... me lo salto".
      if (this.user.name === 'Diaz') {
        this.user.name = 'Jesus';
      } else {
        this.user.name = 'Diaz';
      }

      console.log('Cambiado en JS, pero el HTML seguirá diciendo Jesus');
    }, 1000);
  }

  updateNameManual() {
    //  ✅ ESTE FUNCIONA porque es un evento directo de Angular (click).
    if (this.user.name === 'Diaz') {
      this.user.name = 'Jesus';
    } else {
      this.user.name = 'Diaz';
    }
    console.log('Nombre en JS:', this.user.name);
  }


}


// Resumen:
// Evento (click) interno: Angular dice "Algo pasó aquí adentro, voy a re-renderizar este componente por si las moscas" (lo marca como dirty). Por eso te funcionó.
// 1. Cambio de referencia en un @Input()
// 2. Eventos originados dentro del componente (click), (input), o (submit)
// 3. Emisión de un Observable vinculado con el | async pipe
// 4. Actualización de una Signal leída en el Template
// 5. Llamada manual a ChangeDetectorRef.markForCheck()

// Mutación externa (Async/Timeout/Service): Angular dice "Yo no vi ningún evento aquí, y el objeto user sigue siendo el mismo objeto de siempre... no hago nada". Aquí es donde OnPush te castiga.

// ----------------------------------------
// Soluciones:
// Opción A: Cambio de Referencia (Inmutabilidad)
// En lugar de cambiar la propiedad, creamos un objeto nuevo. Esta es la base de la programación funcional y lo que mejor se lleva con OnPush.

// updateNameFixed() {
//   // ✅ FIX: Creamos una copia con el nuevo valor. Nueva referencia = Trigger de OnPush.
//   this.user = { ...this.user, name: 'Diaz' };
// }

// Opción B: Usar una Signal (The Modern Way)
// Si convertimos user en una Signal, Angular "se suscribe" automáticamente a los cambios en el template.

// user = signal({ name: 'Jesus' });

// updateWithSignal() {
//   // ✅ FIX: El método .set() o .update() de la Signal notifica a Angular.
//   this.user.set({ name: 'Diaz' });
// }

// Opción C: Forzar el chequeo manualmente
// A veces no puedes cambiar la estructura de tus datos. En ese caso, le pides permiso a Angular.

// import { ChangeDetectorRef, inject } from '@angular/core';

// private cdr = inject(ChangeDetectorRef);

// updateManualForce() {
//   this.user.name = 'Diaz';
//   // ✅ FIX: "Oye Angular, aunque sea OnPush, márcame como sucio para el próximo ciclo".
//   this.cdr.markForCheck();
// }

// En resumen, OnPush no es un enemigo, sino un aliado que te ayuda a escribir código más predecible y eficiente.
// Solo necesitas entender sus reglas del juego y adaptarte a ellas.


