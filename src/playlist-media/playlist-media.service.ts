import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePlaylistMediaDto } from './dto/create-playlist-media.dto';
import { UpdatePlaylistMediaDto } from './dto/update-playlist-media.dto';

@Injectable()
export class PlaylistMediaService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async create(createPlaylistMediaDto: CreatePlaylistMediaDto) {
    console.log('DTO recebido:', createPlaylistMediaDto);
  
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlist_media')
      .insert([createPlaylistMediaDto])
      .select();
  
    if (error) {
      throw new Error(error.message);
    }
  
    return data;
  }

  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlist_media')
      .select(`
        *,
        playlists (
          id,
          nome
        ),
        media (
          id,
          nome
        )
      `);

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlist_media')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async update(id: number, updatePlaylistMediaDto: UpdatePlaylistMediaDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlist_media')
      .update(updatePlaylistMediaDto)
      .eq('id', id)
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async remove(id: number) {
    const { error } = await this.supabaseService
      .getClient()
      .from('playlist_media')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return {
      message: 'Playlist media removida com sucesso',
    };
  }
}
