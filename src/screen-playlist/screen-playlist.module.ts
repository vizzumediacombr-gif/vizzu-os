import { Module } from '@nestjs/common';

import { SupabaseModule } from '../supabase/supabase.module';

import { ScreenPlaylistService } from './screen-playlist.service';
import { ScreenPlaylistController } from './screen-playlist.controller';

@Module({
  imports: [SupabaseModule],
  controllers: [ScreenPlaylistController],
  providers: [ScreenPlaylistService],
})
export class ScreenPlaylistModule {}