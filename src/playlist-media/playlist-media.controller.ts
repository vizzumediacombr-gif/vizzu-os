import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PlaylistMediaService } from './playlist-media.service';
import { CreatePlaylistMediaDto } from './dto/create-playlist-media.dto';
import { UpdatePlaylistMediaDto } from './dto/update-playlist-media.dto';

@ApiTags('playlist-media')
@Controller('playlist-media')
export class PlaylistMediaController {
  constructor(private readonly playlistMediaService: PlaylistMediaService) {}

  @Post()
  create(@Body() createPlaylistMediaDto: CreatePlaylistMediaDto) {
    return this.playlistMediaService.create(createPlaylistMediaDto);
  }

  @Get()
  findAll() {
    return this.playlistMediaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.playlistMediaService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePlaylistMediaDto: UpdatePlaylistMediaDto,
  ) {
    return this.playlistMediaService.update(+id, updatePlaylistMediaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.playlistMediaService.remove(+id);
  }
}
