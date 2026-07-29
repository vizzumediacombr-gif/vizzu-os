import { PartialType } from '@nestjs/swagger';
import { CreateScreenPlaylistDto } from './create-screen-playlist.dto';

export class UpdateScreenPlaylistDto extends PartialType(CreateScreenPlaylistDto) {}
