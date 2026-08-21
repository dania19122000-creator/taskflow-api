import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}
     async create(data: { email: string; password: string; }) {

        return this.prisma.user.create({
            data,
            select: {
                id: true,
                email: true,
                createdAt: true,
                updatedAt: true,
                role: true,
            }
        });
    }
    async findByEmail(email: string) {    
        return this.prisma.user.findUnique({
            where: { email },
        });
    }
    async findById(id: number) {
        return this.prisma.user.findUnique({
            where: { id },
        });
    }
}
