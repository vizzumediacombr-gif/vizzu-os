import { PartialType } from '@nestjs/swagger';
import { CreatePlaylistMediaDto } from './create-playlist-media.dto';

export class UpdatePlaylistMediaDto extends PartialType(CreatePlaylistMediaDto) {}
