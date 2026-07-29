import { ApiProperty } from '@nestjs/swagger';

export class CreateScheduleDto {
  @ApiProperty({
    example: 3,
    description: 'ID da playlist',
  })
  playlist_id: number;

  @ApiProperty({
    example: '08:00:00',
    description: 'Horário de início',
  })
  start_time: string;

  @ApiProperty({
    example: '18:00:00',
    description: 'Horário de término',
  })
  end_time: string;

  @ApiProperty({
    example: '1,2,3,4,5',
    description: 'Dias da semana (0=Domingo, 6=Sábado)',
  })
  days_of_week: string;

  @ApiProperty({
    example: true,
    description: 'Agendamento ativo',
  })
  active: boolean;
}