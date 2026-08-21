import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create.task.dto';
import { NotFoundException } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update.task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { FilterTasksDto } from './dto/filter-tasks.dto';
import { EventsGateway } from 'src/events/events/events.gateway';

@Injectable()
export class TasksService {
    constructor(private readonly prisma: PrismaService, private readonly eventsGateway: EventsGateway) {}

    async create(createTaskDto: CreateTaskDto, userId: number) {
        const task = await this.prisma.task.create({
            data: {
                title: createTaskDto.title,
                description: createTaskDto.description,
                userId: userId // береться из req.user.id в контроллере
            },
        });
        this.eventsGateway.notifyUser(userId, 'taskCreated', task); // уведомляем пользователя о создании задачи

        return task;
    }
      
    async findAll(filterTasksDto: FilterTasksDto, userId: number) {
        return this.prisma.task.findMany({
            where: {
                userId: userId, // фильтруем задачи по userId, чтобы пользователь видел только свои задачи
                status: filterTasksDto.status,
                title: {
                    contains: filterTasksDto.search,//  это условие для поиска по названию задачи, если передан параметр search
                    mode: 'insensitive', // это условие делает поиск нечувствительным к регистру, то есть "Task" и "task" будут считаться одинаковыми
                },   
                
            },
            orderBy: {
                    [filterTasksDto.sortBy || 'createdAt']: filterTasksDto.sortOrder || 'desc', // сортировка по полю sortBy, если оно передано, иначе по createdAt, и по порядку sortOrder, если оно передано, иначе по убыванию
                },
                skip: (filterTasksDto.page - 1) * filterTasksDto.limit, // пропуск первых (page - 1) * limit задач, чтобы получить нужную страницу
                take: filterTasksDto.limit, // количество задач на странице
        });
    }
    async findOne(id: number, userId: number) {
        return this.prisma.task.findUnique({

            where: { id, userId }, // добавляем userId в условие поиска
        })
    }
    async delete(id: number, userId: number){
        const task = await this.findOne(id, userId);
        if(!task) {
            throw new NotFoundException(`Task with id ${id} not found`);
        }

        const deletedTask = await this.prisma.task.delete({
            where: { id, userId }, // добавляем userId в условие удаления
        });
        this.eventsGateway.notifyUser(userId, 'taskDeleted', task); // уведомляем пользователя о создании задачи

        return deletedTask;
    }

    async update(id: number, updateTaskDto: UpdateTaskDto, userId: number) {
        const task = await this.findOne(id, userId);
        if(!task) {
            throw new NotFoundException(`Task with id ${id} not found`);
        }
        // Update the task with the new values

        const updatedTask = await this.prisma.task.update({
            where: { id, userId }, // добавляем userId в условие обновления
            data: {
                title: updateTaskDto.title,
                description: updateTaskDto.description,
            },
        });
        this.eventsGateway.notifyUser(userId, 'taskUpdated', updatedTask); // уведомляем пользователя о создании задачи
        return updatedTask;
    }
}
