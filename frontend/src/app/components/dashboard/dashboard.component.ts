import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { LoginFormComponent } from '../login-form/login-form.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LoginFormComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  greetingData: any;
  greetingError: string | null = null;
  greetingLoading = true;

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
  }
}
