export class CreateMediaDto {
  nome: string;
  tipo: string;
  url: string;
  tamanho: number;
  duracao?: number;
  thumbnail?: string;
  client_id: number;
}