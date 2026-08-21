import { IsEnum, IsIn, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from 'src/prisma/generated/enums';
import { PaginationDto } from './pagination.dto';

export class FilterTasksDto extends PaginationDto {
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @IsIn(['title', 'description', 'status', 'createdAt', 'updatedAt']) //  декоратор для проверки, что значение sortBy является одним из допустимых значений
    sortBy?: 'title' | 'description' | 'status' | 'createdAt' | 'updatedAt';

    @IsOptional()
    @IsIn(['asc', 'desc'])
    sortOrder?: 'asc' | 'desc';


}