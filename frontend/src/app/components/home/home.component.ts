import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { LoginFormComponent } from '../login-form/login-form.component';
import { RegisterFormComponent } from '../register-form/register-form.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, LoginFormComponent, RegisterFormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  greetingData: any;
  greetingError: string | null = null;
  greetingLoading = true;

  usersData: any[] = [];
  usersError: string | null = null;
  usersLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getGreeting().subscribe({
      next: (res) => {
        this.greetingData = res;
        this.greetingLoading = false;
      },
      error: (err) => {
        this.greetingError = err.message;
        this.greetingLoading = false;
      }
    });

    this.apiService.getUsers().subscribe({
      next: (res) => {
        this.usersData = res.users;
        this.usersLoading = false;
      },
      error: (err) => {
        this.usersError = err.message;
        this.usersLoading = false;
      }
    });
  }
}
