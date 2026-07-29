import { Module } from '@nestjs/common';

import { SupabaseModule } from '../supabase/supabase.module';

import { ScheduleService } from './schedule.service';
import { ScheduleController } from './schedule.controller';

@Module({
  imports: [SupabaseModule],
  controllers: [ScheduleController],
  providers: [ScheduleService],
})
export class ScheduleModule {}