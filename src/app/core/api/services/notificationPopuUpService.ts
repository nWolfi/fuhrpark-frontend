import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationPopUpService {
  private messageSubject = new Subject<string>();
  message$ = this.messageSubject.asObservable();

  askToCreateUser = signal<string>('');

  show(message: string) {
    this.messageSubject.next(message);
  }

  closePopUp() {
    this.messageSubject.next('');
  }

  createUser() {}

  closeCreateUserWindow() {
    this.askToCreateUser.set('');
  }
}
