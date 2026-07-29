import { Test, TestingModule } from '@nestjs/testing';
import { ScreenPlaylistController } from './screen-playlist.controller';
import { ScreenPlaylistService } from './screen-playlist.service';

describe('ScreenPlaylistController', () => {
  let controller: ScreenPlaylistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScreenPlaylistController],
      providers: [ScreenPlaylistService],
    }).compile();

    controller = module.get<ScreenPlaylistController>(ScreenPlaylistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
