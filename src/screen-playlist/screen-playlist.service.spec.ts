import { Test, TestingModule } from '@nestjs/testing';
import { ScreenPlaylistService } from './screen-playlist.service';

describe('ScreenPlaylistService', () => {
  let service: ScreenPlaylistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScreenPlaylistService],
    }).compile();

    service = module.get<ScreenPlaylistService>(ScreenPlaylistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
