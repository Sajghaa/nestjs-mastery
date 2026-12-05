import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { LoggerService } from './logger.service';
import { APP_NAME } from './constants';
import { TrackerService } from './tracker.service';
import { LoggerMiddleware } from 'src/common/middleware/logger.middleware';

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
export class TasksModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('tasks');
  }
}
