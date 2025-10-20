import { Component, inject } from '@angular/core';
import { MsalAuthService } from '../../core/api/services/msal-auth.service';

@Component({
  selector: 'app-login-component',
  imports: [],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss',
})
export class LoginComponent {
  private readonly msalAuthService = inject(MsalAuthService);

  handleLogin() {
    this.msalAuthService.loginPopup();
  }
}
