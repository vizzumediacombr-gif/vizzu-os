import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { ApiTags } from '@nestjs/swagger';

import { ScreenPlaylistService } from './screen-playlist.service';
import { CreateScreenPlaylistDto } from './dto/create-screen-playlist.dto';
import { UpdateScreenPlaylistDto } from './dto/update-screen-playlist.dto';

@ApiTags('screen-playlist')
@Controller('screen-playlist')
export class ScreenPlaylistController {
  constructor(
    private readonly screenPlaylistService: ScreenPlaylistService,
  ) {}

  @Post()
  create(@Body() createScreenPlaylistDto: CreateScreenPlaylistDto) {
    return this.screenPlaylistService.create(createScreenPlaylistDto);
  }

  @Get()
  findAll() {
    return this.screenPlaylistService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.screenPlaylistService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateScreenPlaylistDto: UpdateScreenPlaylistDto,
  ) {
    return this.screenPlaylistService.update(
      +id,
      updateScreenPlaylistDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.screenPlaylistService.remove(+id);
  }
}