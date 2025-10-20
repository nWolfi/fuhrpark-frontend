import { Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page-component/home-page-component';
import { StartTripComponent } from './components/start-trip-component/start-trip-component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'start-trip/:vehicleId', component: StartTripComponent },
  { path: '**', component: HomePageComponent },
];
