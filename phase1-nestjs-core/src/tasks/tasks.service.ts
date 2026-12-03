import { Injectable, NotFoundException } from '@nestjs/common';
import type { Task } from './task.model';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from '../prisma/prisma.service';
import { LoggerService } from './logger.service';
import { APP_NAME } from './constants';
import { Inject } from '@nestjs/common';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: LoggerService,
    @Inject(APP_NAME) private readonly appName: string,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.prisma.task.findMany();
  }

  async findOne(id: string): Promise<Task> {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task with id "${id}" not found`);
    }
    return task;
  }

  async create(input: CreateTaskDto): Promise<Task> {
    this.logger.log(`[${this.appName}] Creating task: ${input.title}`);
    
    return this.prisma.task.create({
      data: {
        title: input.title,
        description: input.description,
      },
    });
  }

  async update(id: string, input: UpdateTaskDto): Promise<Task> {
    await this.findOne(id); // Ensure it exists and throw 404 if not
    
    return this.prisma.task.update({
      where: { id },
      data: input,
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.prisma.task.delete({ where: { id } });
  }
}
