import { Injectable, NotFoundException, Inject, Scope } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { CreateTaskInput, Task, UpdateTaskInput } from './task.model';
import { LoggerService } from './logger.service';
import { APP_NAME } from './constants';
@Injectable({ scope: Scope.REQUEST })
export class TasksService {
  private tasks: Task[] = [];
  constructor(
    private readonly logger: LoggerService,
    @Inject(APP_NAME) private readonly appName: string,
  ) {}

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Task with id "${id}" not found`);
    }
    return task;
  }

  create(input: CreateTaskInput): Task {
    this.logger.log(`[${this.appName}] Creating task: ${input.title}`);
    const now = new Date();
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.push(task);
    return task;
  }

  update(id: string, input: UpdateTaskInput): Task {
    console.log('🔥 UPDATE METHOD HIT!', id, input); // Add this line
    const task = this.findOne(id);
    Object.assign(task, input, { updatedAt: new Date() });
    return task;
  }

  remove(id: string): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task with id "${id}" not found`);
    }
    this.tasks.splice(index, 1);
  }
}
