import { Controller, Param, Query, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create.task.dto';
import { Body, Post, Get, Delete, Patch } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update.task.dto';
import { ParseIntPipe } from '@nestjs/common'; // Import ParseIntPipe for parsing string to number
import { FilterTasksDto } from './dto/filter-tasks.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.auth.guard';
import { Request } from '@nestjs/common';

@Controller('tasks')
@UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to all routes in this controller
export class TasksController {
    constructor(private readonly tasksService: TasksService) {}

    @Post()
    create(@Body() createTaskDto: CreateTaskDto, @Request() req) { // This method creates a new task
        return this.tasksService.create(createTaskDto, req.user.id); // Use the user ID from the request object
        
    }
    @Get()
    findAll(@Query() filterTasksDto: FilterTasksDto, @Request() req) { // This method retrieves all tasks, optionally filtered by status
        return this.tasksService.findAll(filterTasksDto, req.user.id);  
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @Request() req) { // This method retrieves a single task by its ID
        return this.tasksService.findOne(id, req.user.id); // Use the user ID from the request object
    }
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number, @Request() req) { // This method deletes a single task by its ID
        return this.tasksService.delete(id, req.user.id); // Use the user ID from the request object
    }
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto, @Request() req) { // This method updates a single task by its ID
        return this.tasksService.update(id, updateTaskDto, req.user.id); // Use the user ID from the request object
    }

}
