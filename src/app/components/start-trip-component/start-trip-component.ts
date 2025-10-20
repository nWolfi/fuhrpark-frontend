import { Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { VehicleComponent } from '../vehicle-component/vehicle-component';
import { ActivatedRoute } from '@angular/router';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { VehicleService } from '../../core/api/services/vehicle.serive';
import { CommonModule } from '@angular/common';
import { Driver } from '../../models/api/entities/driver.model';
import { DriverService } from '../../core/api/services/driver.service';
import { FormsModule } from '@angular/forms';
import { NotificationPopUpService } from '../../core/api/services/notificationPopuUpService';
import { StartLocation } from '../../models/api/entities/start_location.model';
import { Subject, takeUntil } from 'rxjs';
import { CreateVehicleCareModel } from '../../models/api/dtos/vehicle_care_dtos/create_vehicle_care.model';
import { CreateTripDto } from '../../models/api/dtos/trip_dtos/create_trip.dto';
import { CreateStartLocationDto } from '../../models/api/dtos/start_location_dtos/create_start_location.dto';
import { StartLocationService } from '../../core/api/services/start_location.service';
import { FinishLocationService } from '../../core/api/services/finish_location.service';
import { TripService } from '../../core/api/services/trip_service';
import { CreateFinishLocationDto } from '../../models/api/dtos/finish_location_dtos/create_finish_location.dto';
import { VehicleCareService } from '../../core/api/services/vehicle_care.service';
import { CreateVehicleCareDto } from '../../models/api/dtos/vehicle_care_dtos/create_vehicle_care.dto';

@Component({
  selector: 'app-start-trip-component',
  imports: [MatIconModule, VehicleComponent, CommonModule, FormsModule],
  templateUrl: './start-trip-component.html',
  styleUrl: './start-trip-component.scss',
})
export class StartTripComponent implements OnInit {
  private destroy$ = new Subject<void>();

  private readonly vehicleService = inject(VehicleService);
  private readonly driverService = inject(DriverService);
  private readonly startLocationService = inject(StartLocationService);
  private readonly finishLocationService = inject(FinishLocationService);
  private readonly vehicleCareService = inject(VehicleCareService);
  private readonly tripService = inject(TripService);
  private readonly notificationPopUpService = inject(NotificationPopUpService);
  private readonly ActivatedRoute = inject(ActivatedRoute);

  startingTime: Date = new Date();

  vehicle!: Vehicle;
  driver!: Driver;

  odometerInput: number = 0;
  trippurposeInput: string = '';

  driverInput!: string;
  startLocationInput!: string;
  finishLocationInput!: string;

  refilledLiterInput!: number;
  refillCostInput!: number;
  carwashCostInput!: number;

  startLocation?: StartLocation;

  vehicleCares: CreateVehicleCareModel[] = [];

  isTripStarted: boolean = false;
  isGasStationAcitaved: boolean = false;

  ngOnInit(): void {
    const vehicleId = this.ActivatedRoute.snapshot.paramMap.get('vehicleId');

    if (vehicleId) {
      this.vehicleService
        .getVehicleById(vehicleId)
        .pipe(takeUntil(this.destroy$))
        .subscribe((res) => {
          this.vehicle = res;
        });
    }
  }

  startTripButtonClicked() {
    if (!this.driverInput || !this.startLocationInput) {
      this.notificationPopUpService.show(
        'insert your Acronym and your stat location!'
      );
      return;
    }

    this.driverService
      .getDriverByAcronym(this.driverInput)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        if (!res) {
          this.notificationPopUpService.askToCreateUser.set(this.driverInput);
          return;
        }
        this.driver = res;

        this.isTripStarted = true;

        this.startingTime = new Date();
      });
  }

  gasStationCklicked() {
    this.refilledLiterInput = 0;
    this.refillCostInput = 0;
    this.carwashCostInput = 0;
    this.isGasStationAcitaved = !this.isGasStationAcitaved;
  }

  gasStationConfirmCklicked() {
    const care: CreateVehicleCareModel = {
      refueled_liters: this.refilledLiterInput,
      fuel_cost: this.refillCostInput,
      car_wash_cost: this.carwashCostInput,
    };

    this.vehicleCares.push(care);

    this.isGasStationAcitaved = !this.isGasStationAcitaved;
  }

  deleteVehilceCare(index: number) {
    this.vehicleCares.splice(index, 1);
  }

  finishTripButtonClicked() {
    const createStartLocationDto: CreateStartLocationDto = {
      user_input: this.startLocationInput,
    };

    const createFinishLocationDto: CreateFinishLocationDto = {
      user_input: this.finishLocationInput,
    };

    let startLocationId: string = '';

    this.startLocationService
      .createStartLocation(createStartLocationDto)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        if (!res) {
          this.notificationPopUpService.show('could not create start location');
          return;
        } else {
          startLocationId = res.start_location_id;

          this.finishLocationService
            .createFinishLocation(createFinishLocationDto)
            .pipe(takeUntil(this.destroy$))
            .subscribe((res) => {
              if (!res) {
                this.notificationPopUpService.show(
                  'could not create finish location'
                );
                return;
              } else {
                const createTripDto: CreateTripDto = {
                  driver_id: this.driver.driver_id,
                  start_location_id: startLocationId,
                  finish_location_id: res.finish_location_id,
                  start_time: this.startingTime,
                  vehicle_id: this.vehicle.vehicle_id,
                  finish_time: new Date(),
                  driven_kilometers: this.vehicle.odometer + this.odometerInput,
                  trip_purpose: this.trippurposeInput,
                };

                this.tripService
                  .createTrip(createTripDto)
                  .pipe(takeUntil(this.destroy$))
                  .subscribe((res) => {
                    if (!res) {
                      this.notificationPopUpService.show(
                        'could not create trip'
                      );
                      return;
                    } else {
                      this.vehicleCares.forEach((vehicleCare) => {
                        const createVehicleCareDto: CreateVehicleCareDto = {
                          trip_id: res.trip_id,
                          refueled_liters: vehicleCare.refueled_liters,
                          fuel_cost: vehicleCare.fuel_cost,
                          car_wash_cost: vehicleCare.car_wash_cost,
                        };

                        this.vehicleCareService
                          .creatVehicleCare(createVehicleCareDto)
                          .pipe(takeUntil(this.destroy$))
                          .subscribe((res) => {
                            if (!res) {
                              this.notificationPopUpService.show(
                                'could not create VehicleCare'
                              );
                            } else {
                              this.notificationPopUpService.show(
                                'Succsess fully created trip!'
                              );
                            }
                          });
                      });
                    }
                  });
              }
            });
        }
      });
  }
}
