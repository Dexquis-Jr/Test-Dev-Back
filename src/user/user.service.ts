import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
// import { Prisma } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  /* La methode qui permet de créer un utilisateur, elle vérifie si le numéro de téléphone existe déjà
   si oui, elle lance une exception ConflictException au elle s'assure que le nom n'est pas vide
   apres quoi elle crée l'utilisateur et lui attribue les données un montantTotal initialisé à 0 cella se fait au niveau du dto*/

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
}
