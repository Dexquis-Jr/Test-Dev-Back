import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(private prisma: PrismaService) {}

  //   La methode qui permet de créer une transaction
  async createTransaction(userId: string, dto: CreateTransactionDto) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException('Utilisateur introuvable');
      }

      if (dto.type === 'DEBIT' && user.montantTotal < dto.montant) {
        throw new BadRequestException('Solde insuffisant');
      }

      let newSolde: number;

      if (dto.type === 'CREDIT') {
        newSolde = user.montantTotal + dto.montant;
      } else if (dto.type === 'DEBIT') {
        newSolde = user.montantTotal - dto.montant;
      } else {
        throw new BadRequestException('Type de transaction invalide');
      }

      await tx.user.update({
        where: { id: userId },
        data: { montantTotal: newSolde },
      });

      return tx.transaction.create({
        data: {
          montant: dto.montant,
          type: dto.type,
          userId: user.id,
          status: 'SUCCESS',
        },
      });
    });
  }
  //   Fin de la methode

  //   La methode qui permet de lister les transactions d’un utilisateur
  async getUserTransactions(id: string) {
    const TransactionUser = await this.prisma.user.findUnique({
      where: { id },
      include: {
        transactions: {
          select: {
            id: true,
            montant: true,
            type: true,
            status: true,
            date: true,
          },
        },
      },
    });
    return TransactionUser;
  }
  //  Fin de l methode

  //   La methode qui permet de lister toutes les transactions

  async getAllTransactions() {
    return this.prisma.transaction.findMany({
      orderBy: { date: 'desc' },
    });
  }
  //  Fin de l methode
}
