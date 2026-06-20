import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EventBusService {
  readonly events$ = new Subject<string>();

  emit(event: string) {
    this.events$.next(event);
  }
}
