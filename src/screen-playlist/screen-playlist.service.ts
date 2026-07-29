import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateScreenPlaylistDto } from './dto/create-screen-playlist.dto';
import { UpdateScreenPlaylistDto } from './dto/update-screen-playlist.dto';

@Injectable()
export class ScreenPlaylistService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async create(createScreenPlaylistDto: CreateScreenPlaylistDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screen_playlist')
      .insert([createScreenPlaylistDto])
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screen_playlist')
      .select(`
        *,
        screens (
          id,
          nome
        ),
        playlists (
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
      .from('screen_playlist')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async update(
    id: number,
    updateScreenPlaylistDto: UpdateScreenPlaylistDto,
  ) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screen_playlist')
      .update(updateScreenPlaylistDto)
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
      .from('screen_playlist')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return {
      message: 'Vinculação tela/playlist removida com sucesso',
    };
  }
}