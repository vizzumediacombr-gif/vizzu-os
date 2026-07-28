import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class MediaService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async upload(file: Express.Multer.File, clientId: number) {
    const supabase = this.supabaseService.getClient();
  
    const fileName = `${Date.now()}-${file.originalname}`;
  
    const { error: uploadError } = await supabase.storage
      .from('media')
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });
  
    if (uploadError) {
      throw new Error(uploadError.message);
    }
  
    const {
      data: { publicUrl },
    } = supabase.storage.from('media').getPublicUrl(fileName);
  
    const { data, error } = await supabase
      .from('media')
      .insert([
        {
          nome: file.originalname,
          tipo: file.mimetype,
          url: publicUrl,
          tamanho: file.size,
          duracao: null,
          thumbnail: null,
          client_id: clientId,
        },
      ])
      .select()
      .single();
  
      if (error) {
        throw new Error(error.message);
      }
  
      return data;
    }
  }