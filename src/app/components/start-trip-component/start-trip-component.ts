import { Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { VehicleComponent } from '../vehicle-component/vehicle-component';
import { ActivatedRoute } from '@angular/router';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { VehicleService } from '../../core/api/services/vehicle.serive';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-start-trip-component',
  imports: [MatIconModule, VehicleComponent, CommonModule],
  templateUrl: './start-trip-component.html',
  styleUrl: './start-trip-component.scss',
})
export class StartTripComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  private readonly ActivatedRoute = inject(ActivatedRoute);

  vehicle$!: Observable<Vehicle>;

  ngOnInit(): void {
    const vehicleId = this.ActivatedRoute.snapshot.paramMap.get('vehicleId');

    if (vehicleId) {
      console.log(vehicleId);

      this.vehicle$ = this.vehicleService.getVehicleById(vehicleId);
    }
  }
}
