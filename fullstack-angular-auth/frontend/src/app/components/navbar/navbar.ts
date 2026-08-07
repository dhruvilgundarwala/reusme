import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  standalone: false,
  styleUrls: ['./navbar.css']
})
export class Navbar {
  constructor(public authService: AuthService) {}

  onLogout() {
    this.authService.logout();
  }
}
