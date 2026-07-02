import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, SessionResponse } from '../../services/api.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent implements OnInit {
  formData = { username: '', password: '' };
  session$!: Observable<SessionResponse>;

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit() {
    this.session$ = this.apiService.session$;
  }

  onSubmit() {
    this.apiService.login(this.formData).subscribe({
      next: (res) => {
        if (res.message === 'Login successful') {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => console.error('Error submitting form:', err)
    });
  }

  onLogout() {
    this.apiService.logout().subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => console.error('Error logging out:', err)
    });
  }
}
