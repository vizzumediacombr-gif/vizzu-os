import { ApiProperty } from '@nestjs/swagger';

export class CreateScreenPlaylistDto {
  @ApiProperty({ example: 1 })
  screen_id: number;

  @ApiProperty({ example: 3 })
  playlist_id: number;
}