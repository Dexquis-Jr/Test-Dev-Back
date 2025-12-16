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

  async getAllTransactions() {
    return this.prisma.transaction.findMany({
      orderBy: { date: 'desc' },
    });
  }

  //   async getUserTransactions(userId: string) {
  //     const user = await this.prisma.user.findUnique({
  //       where: { id: userId },
  //     });

  //     if (!user) {
  //       throw new NotFoundException('Utilisateur introuvable');
  //     }

  //     return this.prisma.transaction.findMany({
  //       where: { userId: userId },
  //       orderBy: { date: 'desc' },
  //     });
  //   }

  //   async makeTransaction(userId: string, dto: CreateTransactionDto) {
  //     const user = await this.prisma.user.findUnique({
  //       where: { id: userId },
  //     });

  //     if (!user) {
  //       throw new NotFoundException('Utilisateur introuvable');
  //     }

  //     if (dto.montant <= 0) {
  //       throw new BadRequestException('Le montant doit être supérieur à zéro');
  //     }

  //     if (dto.type === 'DEBIT' && user.montantTotal < dto.montant) {
  //       throw new BadRequestException(
  //         'Fonds insuffisants pour cette transaction',
  //       );
  //     }

  //     const newMontantTotal =
  //       dto.type === 'CREDIT'
  //         ? Number(user.montantTotal) + dto.montant
  //         : Number(user.montantTotal) - dto.montant;

  //     await this.prisma.user.update({
  //       where: { id: userId },
  //       data: { montantTotal: newMontantTotal },
  //     });

  //     return this.prisma.transaction.create({
  //       data: {
  //         montant: dto.montant,
  //         type: dto.type,
  //         status: 'SUCCESS',
  //         userId: userId,
  //       },
  //     });
  //   }
}
