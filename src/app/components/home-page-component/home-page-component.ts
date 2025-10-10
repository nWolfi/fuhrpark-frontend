import { Component, inject } from '@angular/core';
import { VehicleService } from '../../core/api/services/vehicle.serive';
import { DriverService } from '../../core/api/services/driver.service';
import { StartLocationService } from '../../core/api/services/start_location.service';
import { Observable } from 'rxjs';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { Driver } from '../../models/api/entities/driver.model';
import { StartLocation } from '../../models/api/entities/start_location.model';
import { CreateStartLocationDto } from '../../models/api/dtos/start_location_dtos/create_start_location.dto';
import { VehicleListComponent } from '../vehicle-list-component/vehicle-list-component';

@Component({
  selector: 'app-home-page-component',
  imports: [VehicleListComponent],
  templateUrl: './home-page-component.html',
  styleUrl: './home-page-component.scss',
})
export class HomePageComponent {
  private readonly vehicleService = inject(VehicleService);
  private readonly driverService = inject(DriverService);
  private readonly startLocationService = inject(StartLocationService);

  vehicles$!: Observable<Vehicle[]>;

  driver1$!: Observable<Driver>;

  driver2$!: Observable<Driver>;

  country?: string;

  city?: string;

  postal_code?: string;

  street?: string;

  street_number?: string;

  user_input?: string;

  location$!: Observable<StartLocation>;

  ngOnInit(): void {
    this.vehicles$ = this.vehicleService.getAllVehicles();

    this.driver1$ = this.driverService.getDriverById(
      'affc06ce-c274-4db0-8b39-50aaba21ba19'
    );

    this.driver2$ = this.driverService.getDriverByAcronym('nwe');
  }

  createStartLocation() {
    const startLocationDto: CreateStartLocationDto = {
      country: this.country,
      city: this.city,
      postal_code: this.postal_code,
      street: this.street,
      street_number: this.street_number,
      user_input: this.user_input,
    };
    this.startLocationService.createStartLocation(startLocationDto).subscribe();
  }

  searchStartLocation() {
    if (!this.country || !this.city || !this.postal_code || !this.street) {
      return;
    }
    this.location$ = this.startLocationService.getStartLocation(
      this.country,
      this.city,
      this.postal_code,
      this.street,
      this.street_number
    );
  }
}
