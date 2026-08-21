import { TasksService } from "./tasks.service";
import { Resolver } from "@nestjs/graphql";
import { Task } from "./task.type";
import { UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt.auth.guard";
import { Query } from "@nestjs/graphql";
import { Context } from "@nestjs/graphql";
import { Args } from "@nestjs/graphql";
import { Mutation } from "@nestjs/graphql";
import { CreateTaskInput } from "./dto/create-task.input";
import { UpdateTaskInput } from "./dto/update-task.input";      


@Resolver(() => Task)
export class TasksResolver {
    constructor(private readonly tasksService: TasksService) {}

    @Query(() => [Task])
    @UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to the findAll query
    async tasks(@Context() context: any) {
        const userId = context.req.user.id; // Get the user ID from the request object
        return this.tasksService.findAll({ page: 1, limit: 10 }, userId); // Pass the user ID to the service method
    }

    @Query(() => Task)
    @UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to the findOne query
    async task(
        @Context() context: any, // Get the request context
        @Args('id') id: number // Get the task ID from the query arguments
    ) {
        const userId = context.req.user.id; // Get the user ID from the request object
        return this.tasksService.findOne(id, userId); // Pass the user ID to the service method
    }

    @Mutation(() => Task)
    @UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to the create mutation
    async createTask(
        @Args('input') input: CreateTaskInput,
        @Context() context: any // Get the request context
    ) {
        const userId = context.req.user.id;
        return this.tasksService.create(input, userId); // Pass the user ID to the service method
    }

    @Mutation(() => Task)
    @UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to the update mutation
    async updateTask(
        @Args('id') id: number,
        @Args('input') input: UpdateTaskInput,
        @Context() context: any // Get the request context
    ) {
        const userId = context.req.user.id;
        return this.tasksService.update(id, input, userId); // Pass the user ID to the service method
    }

    @Mutation(() => Task)
    @UseGuards(JwtAuthGuard) // Apply JwtAuthGuard to the delete mutation
    async deleteTask(
        @Args('id') id: number,
        @Context() context: any // Get the request context
    ) {
        const userId = context.req.user.id;
        return this.tasksService.delete(id, userId); // Pass the user ID to the service method
    }
    




}