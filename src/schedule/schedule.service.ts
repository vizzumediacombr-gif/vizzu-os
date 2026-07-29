import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';

@Injectable()
export class ScheduleService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async create(createScheduleDto: CreateScheduleDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('schedule')
      .insert([createScheduleDto])
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('schedule')
      .select(`
        *,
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
      .from('schedule')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async update(id: number, updateScheduleDto: UpdateScheduleDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('schedule')
      .update(updateScheduleDto)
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
      .from('schedule')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return {
      message: 'Agendamento removido com sucesso',
    };
  }
}