import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MessageService {
  readonly messages$ = new Subject<string>();

  send(msg: string) {
    this.messages$.next(msg);
  }
}
