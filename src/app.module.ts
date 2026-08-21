import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/module.prisma';
import { AuthModule } from './auth/auth.module';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { EventsGateway } from './events/events/events.gateway';
import { EventsModule } from './events/events.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { TaskStatus } from './tasks/task.type';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(TaskStatus, {
  name: 'TaskStatus',
});

@Module({
  imports: [TasksModule, EventsModule, ConfigModule.forRoot({
    isGlobal: true,
  }), PrismaModule, AuthModule, UsersModule, 
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),})],
  controllers: [UsersController],
  providers: [EventsGateway],
  
})
export class AppModule {}
