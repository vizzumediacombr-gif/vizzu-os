import { Test, TestingModule } from '@nestjs/testing';
import { PlaylistMediaService } from './playlist-media.service';

describe('PlaylistMediaService', () => {
  let service: PlaylistMediaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlaylistMediaService],
    }).compile();

    service = module.get<PlaylistMediaService>(PlaylistMediaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
