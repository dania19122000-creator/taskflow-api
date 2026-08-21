import { InputType } from '@nestjs/graphql';
import { Field } from '@nestjs/graphql';
import { TaskStatus } from '../task.type';

@InputType()
export class CreateTaskInput {
    @Field(() => String)
    title!: string;

    @Field(() => String)
    description!: string;

    @Field({ nullable: true })
    status?: TaskStatus;

}