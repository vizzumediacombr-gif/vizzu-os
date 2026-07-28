import { Injectable } from '@nestjs/common';
import { CreateScreenDto } from './dto/create-screen.dto';
import { UpdateScreenDto } from './dto/update-screen.dto';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class ScreensService {

  constructor(
    private readonly supabaseService: SupabaseService,
  ) {}

  private screens = [
    {
      id: 1,
      nome: 'Recepção Loja Centro',
      status: 'online',
      cidade: 'São Paulo',
      segmento: 'Loja',
    },
    {
      id: 2,
      nome: 'Padaria Central',
      status: 'offline',
      cidade: 'Campinas',
      segmento: 'Padaria',
    },
  ];

  async create(createScreenDto: CreateScreenDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screens')
      .insert([createScreenDto])
      .select();
  
    if (error) {
      throw new Error(error.message);
    }
  
    return {
      message: 'Tela cadastrada com sucesso',
      data,
    };
  }

  async findAll() {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screens')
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
      .from('screens')
      .select('*')
      .eq('id', id)
      .single();
  
    if (error) {
      throw new Error(error.message);
    }
  
    return data;
  }

  async update(id: number, updateScreenDto: UpdateScreenDto) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('screens')
      .update(updateScreenDto)
      .eq('id', id)
      .select();
  
    if (error) {
      throw new Error(error.message);
    }
  
    return {
      message: `Tela ${id} atualizada com sucesso`,
      data,
    };
  }

  async remove(id: number) {
    const { error } = await this.supabaseService
      .getClient()
      .from('screens')
      .delete()
      .eq('id', id);
  
    if (error) {
      throw new Error(error.message);
    }
  
    return {
      message: `Tela ${id} removida com sucesso`,
    };
  }

}