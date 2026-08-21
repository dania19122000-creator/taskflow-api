import { Type } from "class-transformer";
import { IsInt, IsNumber, IsOptional, IsPositive, Max, Min } from "class-validator";


export class PaginationDto {
    @IsInt()
    @IsOptional()
    @Min(1)
    @Type(() => Number) // Transform the value to a number
    page: number = 1;
    @IsInt()
    @IsOptional()
    @Min(1)
    @Type(() => Number)
    @Max(100)
    limit: number = 10;


   
}