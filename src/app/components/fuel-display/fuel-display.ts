import { Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-fuel-display',
  imports: [MatIconModule],
  templateUrl: './fuel-display.html',
  styleUrl: './fuel-display.scss',
})
export class FuelDisplay {
  fuelLevel = input<number>(0);
  fuelCapacity = input<number>(0);

  fuelPercentage = computed(() => {
    const level = this.fuelLevel();
    const capacity = this.fuelCapacity();
    return capacity > 0 ? (level / capacity) * 100 : 0;
  });
}
