import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePlaylistDto } from './dto/create-playlist.dto';
import { UpdatePlaylistDto } from './dto/update-playlist.dto';

@Injectable()
export class PlaylistsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async create(createPlaylistDto: CreatePlaylistDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlists')
      .insert([createPlaylistDto])
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlists')
      .select(`
        *,
        clients (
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
      .from('playlists')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async update(id: number, updatePlaylistDto: UpdatePlaylistDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('playlists')
      .update(updatePlaylistDto)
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
      .from('playlists')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return {
      message: 'Playlist removida com sucesso',
    };
  }
}