import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { DashboardModule } from './dashboard/dashboard.module';
import { ScreensModule } from './screens/screens.module';
import { SupabaseModule } from './supabase/supabase.module';
import { ClientsModule } from './clients/clients.module';
import { MediaModule } from './media/media.module';
import { PlaylistsModule } from './playlists/playlists.module';
import { PlaylistMediaModule } from './playlist-media/playlist-media.module';
import { ScheduleModule } from './schedule/schedule.module';
import { ScreenPlaylistModule } from './screen-playlist/screen-playlist.module';
import { DeviceModule } from './device/device.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SupabaseModule,
    DashboardModule,
    ScreensModule,
    ClientsModule,
    MediaModule,
    PlaylistsModule,
    PlaylistMediaModule,
    ScheduleModule,
    ScreenPlaylistModule,
    DeviceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}