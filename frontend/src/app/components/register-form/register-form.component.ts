import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.css'
})
export class RegisterFormComponent {
  formData = { name: '', age: '', city: '', username: '', password: '', email: '' };

  constructor(private apiService: ApiService, private router: Router) {}

  onSubmit() {
    this.apiService.register(this.formData).subscribe({
      next: (res) => {
        if (res.message === 'User added') {
          this.router.navigate(['/']);
        }
      },
      error: (err) => console.error('Error submitting form:', err)
    });
  }
}
