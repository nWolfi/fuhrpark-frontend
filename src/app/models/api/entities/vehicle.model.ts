export interface Vehicle {
  vehicle_id: string;

  odometer: number;

  fuel_level: number;

  fuel_type?: string;

  is_in_usage: boolean;

  cleaned: boolean;

  license_plate: string;

  fuel_capacity: number;
}
