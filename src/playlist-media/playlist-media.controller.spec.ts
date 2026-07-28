import { Test, TestingModule } from '@nestjs/testing';
import { PlaylistMediaController } from './playlist-media.controller';
import { PlaylistMediaService } from './playlist-media.service';

describe('PlaylistMediaController', () => {
  let controller: PlaylistMediaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlaylistMediaController],
      providers: [PlaylistMediaService],
    }).compile();

    controller = module.get<PlaylistMediaController>(PlaylistMediaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
