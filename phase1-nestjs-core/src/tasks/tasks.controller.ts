import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus, Inject, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthGuard } from '../common/guards/auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { APP_NAME } from './constants';
import { QueryTasksDto } from './dto/query-tasks.dto';


@UseGuards(AuthGuard('jwt'))
@Controller({ path: 'tasks', version: '1' })
export class TasksController {
  constructor(
    private readonly tasksService: TasksService,
    @Inject(APP_NAME) private readonly appName: string,
  ) {}

  @Get('tracker')
  getTracker() {
    return { appName: this.appName };
  }

  @Get()
  async findAll(@Query() query: QueryTasksDto) {
    return this.tasksService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Patch(':id')
  async update( 
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.tasksService.remove(id);
  }
}
