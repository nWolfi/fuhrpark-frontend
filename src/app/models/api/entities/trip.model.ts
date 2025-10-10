export interface Trip {
  trip_id: string;

  driver_id: string;

  vehicle_id: string;

  trip_purpose?: string;

  start_location_id: string;

  finish_location_id: string;

  start_time: Date;

  finish_time?: Date;

  driven_kilometers?: number;
}
