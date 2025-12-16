import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const userExists = await this.prisma.user.findUnique({
      where: {
        phone: dto.phone,
      },
    });

    if (userExists) {
      throw new ConflictException('Le numéro de téléphone existe déjà');
    }

    if (!dto.nom || dto.nom.trim() === '') {
      throw new ConflictException('Le nom est obligatoire');
    }

    return this.prisma.user.create({
      data: dto,
    });
  }

  //   try {
  //     return await this.prisma.user.create({
  //       data: dto,
  //     });
  //   } catch (error) {
  //     if (!dto.nom || dto.nom.trim() === '') {
  //       throw new ConflictException('Le nom est obligatoire');
  //     }
  //   }
  // }

  // async findAll() {
  //   return this.prisma.user.findMany();
  // }

  // async findOne(id: string) {
  //   const user = await this.prisma.user.findUnique({
  //     where: { id },
  //   });

  //   if (!user) {
  //     throw new NotFoundException('Utilisateur introuvable');
  //   }

  //   return user;
  // }

  // async remove(id: string) {
  //   try {
  //     return await this.prisma.user.delete({
  //       where: { id },
  //     });
  //   } catch {
  //     throw new NotFoundException('Utilisateur introuvable');
  //   }
  // }
}
