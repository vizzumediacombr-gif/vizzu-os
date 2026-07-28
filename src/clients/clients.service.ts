import { Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class ClientsService {

  constructor(
    private readonly supabaseService: SupabaseService,
  ) {}

  async create(createClientDto: CreateClientDto) {
  const { data, error } = await this.supabaseService
    .getClient()
    .from('clients')
    .insert([createClientDto])
    .select();

  if (error) {
    throw new Error(error.message);
  }

  return {
    message: 'Cliente cadastrado com sucesso',
    data,
  };
}

async findAll() {
  const { data, error } = await this.supabaseService
    .getClient()
    .from('clients')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

  findOne(id: number) {
    return `This action returns a #${id} client`;
  }

  update(id: number, updateClientDto: UpdateClientDto) {
    return `This action updates a #${id} client`;
  }

  remove(id: number) {
    return `This action removes a #${id} client`;
  }
}
