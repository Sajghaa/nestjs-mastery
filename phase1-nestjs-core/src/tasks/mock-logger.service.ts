import { Injectable } from '@nestjs/common';
import { LoggerService } from './logger.service';

@Injectable()
export class MockLoggerService extends LoggerService {
  public logs: string[] = [];

  log(message: string) {
    this.logs.push(message);
  }
}
