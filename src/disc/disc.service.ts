import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service';

@Injectable()
export class DiscService {
  constructor(private powerService: PowerService) {}

  getData(): string {
    console.log('Drawing 5 watts of power from Power Service');
    this.powerService.supplyPower(5);

    return 'Disc data';
  }
}
