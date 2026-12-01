import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { LoggerService } from './logger.service';
import { APP_NAME } from './constants';
import { TrackerService } from './tracker.service';

@Module({
  controllers: [TasksController],
  providers: [
    TasksService,
    LoggerService,
    TrackerService,
    {
      provide: APP_NAME,
      useValue: 'Task Master API',
    },
  ],
})
export class TasksModule {}
