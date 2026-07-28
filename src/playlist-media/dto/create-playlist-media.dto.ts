import { ApiProperty } from '@nestjs/swagger';

export class CreatePlaylistMediaDto {
  @ApiProperty({ example: 1, description: 'ID da playlist' })
  playlist_id: number;

  @ApiProperty({ example: 1, description: 'ID da mídia' })
  media_id: number;

  @ApiProperty({ example: 0, description: 'Ordem de exibição na playlist' })
  ordem: number;
}
