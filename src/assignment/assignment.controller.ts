import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { Assignment } from './entities/assignment.entity'; // Import the entity directly
// Add guard for authentication (optional)

@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  // Create a new assignment
  // @Post()
  // async create(
  //   @Body() createAssignmentDto: CreateAssignmentDto,
  // ): Promise<Assignment> {
  //   return this.assignmentService.create(createAssignmentDto);
  // }

  // // Get an assignment by ID
  // @Get(':id')
  // async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Assignment> {
  //   return this.assignmentService.findOne(id);
  // }

  // // Get all assignments (optional)
  // @Get()
  // async findAll(): Promise<Assignment[]> {
  //   return this.assignmentService.findAll();
  // }

  // // Update an existing assignment
  // @Put(':id')
  // async update(
  //   @Param('id', ParseUUIDPipe) id: string,
  //   @Body() updateAssignmentDto: UpdateAssignmentDto,
  // ): Promise<Assignment | null> {
  //   return this.assignmentService.update(id, updateAssignmentDto);
  // }

  // // Soft delete an assignment
  // @Delete(':id')
  // async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
  //   return this.assignmentService.remove(id);
  // }
}
