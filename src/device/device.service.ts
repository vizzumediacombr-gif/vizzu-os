import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';

@Injectable()
export class DeviceService {
  constructor(private readonly supabaseService: SupabaseService) {}

  create(createDeviceDto: CreateDeviceDto) {
    return 'Em breve';
  }

  findAll() {
    return 'Em breve';
  }

  findOne(id: number) {
    return `Device ${id}`;
  }

  update(id: number, updateDeviceDto: UpdateDeviceDto) {
    return 'Em breve';
  }

  remove(id: number) {
    return 'Em breve';
  }

  async getPlayer(screenId: number) {
    const supabase = this.supabaseService.getClient();
  
    // Descobre qual playlist pertence à tela
    const { data: screenPlaylist, error } = await supabase
      .from('screen_playlist')
      .select(
        `
        playlist_id,
        playlists (
          id,
          nome
        )
      `,
      )
      .eq('screen_id', screenId)
      .single();
  
    if (error) {
      throw new Error(error.message);
    }
  
    // Busca todas as mídias da playlist
    const { data: media, error: mediaError } = await supabase
      .from('playlist_media')
      .select(
        `
        ordem,
        media (
          id,
          nome,
          url,
          tipo,
          duracao,
          thumbnail
        )
      `,
      )
      .eq('playlist_id', screenPlaylist.playlist_id)
      .order('ordem');
  
    if (mediaError) {
      throw new Error(mediaError.message);
    }
  
    return {
      playlist: screenPlaylist.playlists,
      media,
    };
      }
    }