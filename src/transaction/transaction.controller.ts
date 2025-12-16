import { Controller, Post, Param, Body, Get } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';


@ApiTags('Transactions')
@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post(':userId')
  @ApiOperation({ summary: 'Effectuer une transaction (CREDIT ou DEBIT)' })
  @ApiParam({ name: 'userId', description: 'ID de l’utilisateur' })
  @ApiResponse({ status: 201, description: 'Transaction réussie' })
  @ApiResponse({ status: 400, description: 'Erreur métier' })
  @ApiResponse({ status: 404, description: 'Utilisateur introuvable' })
  makeTransaction(
    @Param('userId') userId: string,
    @Body() dto: CreateTransactionDto,
  ) {
    return this.transactionService.createTransaction(userId, dto);
  }

  @Get('/user/:id')
  @ApiOperation({ summary: 'Lister les transactions d’un utilisateur' })
  @ApiParam({ name: 'userId', description: 'ID de l’utilisateur' })
  @ApiResponse({ status: 200, description: 'Liste des transactions' })
  async getUserTransactions(@Param('id') id: string) {
    const user = await this.transactionService.getUserTransactions(id);
    return { user };
  }

  @Get('/all')
  async getTransactions() {
    const transaction = await this.transactionService.getAllTransactions();
    return { transaction };
  }
}
