import { Module } from '@nestjs/common';
import { PlaylistMediaService } from './playlist-media.service';
import { PlaylistMediaController } from './playlist-media.controller';
import { SupabaseModule } from '../supabase/supabase.module';

@Module({
  imports: [SupabaseModule],
  controllers: [PlaylistMediaController],
  providers: [PlaylistMediaService],
})
export class PlaylistMediaModule {}
