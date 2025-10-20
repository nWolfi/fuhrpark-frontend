import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationPopUpService } from './core/api/services/notificationPopuUpService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'fuhrpark-frontend';

  protected notificationPopUpService = inject(NotificationPopUpService);
}
