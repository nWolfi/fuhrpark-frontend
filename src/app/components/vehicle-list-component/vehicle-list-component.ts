import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { VehicleService } from '../../core/api/services/vehicle.serive';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FuelDisplay } from '../fuel-display/fuel-display';

@Component({
  selector: 'app-vehicle-list-component',
  imports: [CommonModule, MatIconModule, FuelDisplay],
  templateUrl: './vehicle-list-component.html',
  styleUrl: './vehicle-list-component.scss',
})
export class VehicleListComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  vehicles$!: Observable<Vehicle[]>;

  ngOnInit(): void {
    this.vehicles$ = this.vehicleService.getAllVehicles();
  }
}
