import { Module } from '@nestjs/common';

import { SupabaseModule } from '../supabase/supabase.module';

import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';

@Module({
  imports: [SupabaseModule],
  controllers: [DeviceController],
  providers: [DeviceService],
})
export class DeviceModule {}