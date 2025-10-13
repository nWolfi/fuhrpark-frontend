import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { VehicleService } from '../../core/api/services/vehicle.serive';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FuelDisplay } from '../fuel-display/fuel-display';
import { NotificationPopUpService } from '../../core/api/services/notificationPopuUpService';
import { Router } from '@angular/router';
import { VehicleComponent } from '../vehicle-component/vehicle-component';

@Component({
  selector: 'app-vehicle-list-component',
  imports: [CommonModule, MatIconModule, VehicleComponent],
  templateUrl: './vehicle-list-component.html',
  styleUrl: './vehicle-list-component.scss',
})
export class VehicleListComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);
  private readonly notificationPopUpService = inject(NotificationPopUpService);
  private readonly router = inject(Router);

  vehicles$!: Observable<Vehicle[]>;

  ngOnInit(): void {
    this.vehicles$ = this.vehicleService.getAllVehicles();
  }

  vehicleClicked(vehicle: Vehicle) {
    if (!vehicle.is_in_usage) {
      this.router.navigate(['start-trip']);
    } else {
      this.notificationPopUpService.show(
        `${vehicle.license_plate} is already in usage!`
      );
    }
  }
}
