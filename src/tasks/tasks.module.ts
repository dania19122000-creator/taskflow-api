import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { PrismaModule } from 'src/prisma/module.prisma';
import { EventsModule } from 'src/events/events.module';
import { TasksResolver } from './tasks.resolver';

@Module({
  imports: [PrismaModule, EventsModule],
  controllers: [TasksController],
  providers: [TasksService, TasksResolver],
})
export class TasksModule {}
