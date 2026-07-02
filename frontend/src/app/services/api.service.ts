import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AppUser {
  _id: string;
  name: string;
  age: number;
  city: string;
  username: string;
}

export interface SessionResponse {
  loggedIn: boolean;
  user?: { id: string; username: string };
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;
  
  // Track the session globally
  private sessionSubject = new BehaviorSubject<SessionResponse>({ loggedIn: false });
  public session$ = this.sessionSubject.asObservable();

  constructor(private http: HttpClient) {}

  checkSession(): Observable<SessionResponse> {
    return this.http.get<SessionResponse>(`${this.apiUrl}/api/session`, { withCredentials: true }).pipe(
      tap(res => this.sessionSubject.next(res))
    );
  }

  getGreeting(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/greeting`, { withCredentials: true });
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/getUsers`, { withCredentials: true });
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/submit-form`, credentials, { withCredentials: true }).pipe(
      tap(() => this.checkSession().subscribe())
    );
  }

  register(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/register-form`, credentials, { withCredentials: true });
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/logout`, {}, { withCredentials: true }).pipe(
      tap(() => this.sessionSubject.next({ loggedIn: false }))
    );
  }
}
