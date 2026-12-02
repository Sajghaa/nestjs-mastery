import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  // You can add extra fields here if needed, like:
  // @IsBoolean()
  // @IsOptional()
  // completed?: boolean;
}
