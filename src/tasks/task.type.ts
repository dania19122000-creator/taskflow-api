import { ObjectType } from '@nestjs/graphql';
import { Field, Int } from '@nestjs/graphql';

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

@ObjectType()
export class Task {
    @Field(() => Int)
    id!: number;

    @Field(() => String)
    title!: string;

    @Field(() => String)
    description!: string;

    @Field(() => TaskStatus)
    status!: TaskStatus;

    @Field()
    createdAt!: Date;

    @Field()
    updatedAt!: Date;

    @Field({ nullable: true })
    completedAt?: Date;

    @Field(() => Int)
    userId!: number;

}