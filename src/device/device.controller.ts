import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { DeviceService } from './device.service';

@ApiTags('device')
@Controller('device')
export class DeviceController {
  constructor(private readonly deviceService: DeviceService) {}

  @Get('player/:screenId')
  getPlayer(@Param('screenId') screenId: string) {
    return this.deviceService.getPlayer(+screenId);
  }
}