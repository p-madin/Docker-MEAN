import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';

// We can create a new route component on the fly or just use a dummy one if it wasn't generated.
// Wait, I did not generate 'new-route' component. I'll just use a generic path or skip it.
// Actually, I'll generate it later if needed, but for now I'll just put the core ones.

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
