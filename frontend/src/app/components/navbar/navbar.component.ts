import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, SessionResponse } from '../../services/api.service';
import { Observable } from 'rxjs';

interface RouteConfig {
  path: string;
  label: string;
  requireAuth?: boolean;
  guestOnly?: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  session$!: Observable<SessionResponse>;
  
  routes: RouteConfig[] = [
    { path: "/", label: "Home" },
    { path: "/new-route", label: "New Route", guestOnly: true },
    { path: "/dashboard", label: "Dashboard", requireAuth: true }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.session$ = this.apiService.session$;
  }

  getFilteredRoutes(loggedIn: boolean): RouteConfig[] {
    return this.routes.filter(route => {
      if (route.requireAuth && !loggedIn) return false;
      if (route.guestOnly && loggedIn) return false;
      return true;
    });
  }
}
