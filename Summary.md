# Resumen de Ejercicios — Change Detection con OnPush

Cada ejercicio ilustra un escenario distinto donde la estrategia `OnPush` de Angular puede provocar que la vista no se actualice, junto con la solución correspondiente.

---

## Ejercicio 1 — Mutation Trap

**Problema:** El componente padre pasa un objeto `user` al hijo mediante `@Input`. Si se muta una propiedad del objeto directamente (`user.name = ...`), la referencia en memoria no cambia, y el hijo `OnPush` no detecta ninguna diferencia, por lo que su vista queda desactualizada.

**Solución:** Reemplazar el objeto completo usando el operador spread (`{ ...user, name: nuevoValor }`), lo que crea una nueva referencia y activa la detección de cambios en el hijo.

---

## Ejercicio 2 — Service Stream Without async pipe

**Problema:** Un componente `OnPush` se suscribe manualmente a un `Subject` de un servicio y actualiza una propiedad local. Sin notificar a Angular, la vista permanece congelada aunque el valor en JavaScript haya cambiado.

**Solución A:** Llamar a `markForCheck()` dentro del callback del `subscribe`, para marcar el componente como sucio y que Angular lo re-renderice en el siguiente ciclo.

**Solución B (recomendada):** Usar el `async` pipe directamente en el template, ya que internamente llama a `markForCheck()` de forma automática, eliminando la necesidad de gestionar la suscripción manualmente.

---

## Ejercicio 3 — setTimeout Freeze

**Problema:** Al actualizar el estado dentro de un `setTimeout`, la ejecución ocurre fuera del ciclo síncrono de Angular. Zone.js lanza un pase global de detección de cambios, pero los componentes `OnPush` se omiten a menos que estén marcados como sucios.

**Solución:** Llamar a `markForCheck()` dentro del callback del `setTimeout`, para que Angular incluya el componente en el próximo ciclo de detección de cambios y actualice la vista.

---

## Ejercicio 4 — Parent Event, No @Input

**Problema:** El padre emite un evento a través de un servicio compartido (`EventBusService`). Los hijos `OnPush` se suscriben al observable del servicio, pero como no reciben ningún cambio en `@Input` ni generan un evento propio, Angular no tiene razón para re-verificarlos, y su contador nunca se refleja en la vista.

**Solución:** Llamar a `markForCheck()` dentro de la suscripción en el componente hijo, para indicarle a Angular que ese componente necesita ser re-renderizado aunque no haya cambiado ningún `@Input`.

---

## Ejercicio 5 — detectChanges vs markForCheck en ngAfterViewInit

**Objetivo:** Comparar el comportamiento y los riesgos de los dos métodos principales para forzar la actualización de la vista en componentes `OnPush` desde un hook de ciclo de vida.

|                               | `detectChanges()`                                                      | `markForCheck()`                                                   |
| ----------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Cuándo actúa**              | Inmediatamente (síncrono)                                              | En el siguiente ciclo de CD                                        |
| **Alcance**                   | Este componente y sus hijos (hacia abajo)                              | Este componente y sus ancestros (hacia arriba)                     |
| **Riesgo en ngAfterViewInit** | Puede lanzar `ExpressionChangedAfterItHasBeenCheckedError` en modo dev | Siempre seguro, nunca lanza ese error                              |
| **Caso de uso**               | Renders forzados inmediatos, pruebas de integración                    | Hooks de ciclo de vida, suscripciones, callbacks async (preferido) |
