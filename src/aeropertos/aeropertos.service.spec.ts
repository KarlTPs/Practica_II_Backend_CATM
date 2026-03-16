import { Test, TestingModule } from '@nestjs/testing';
import { AeropertosService } from './aeropertos.service';

describe('AeropertosService', () => {
  let service: AeropertosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AeropertosService],
    }).compile();

    service = module.get<AeropertosService>(AeropertosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
