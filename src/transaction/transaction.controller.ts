import { Controller, Post, Param, Body, Get } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@ApiTags('Transactions')
@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  // La route qui permet d'éffectuer une transaction
  @Post(':userId')

  // Cette partie conssiste à documenter automatiquement
  //  l’API  qui permet d'éffectuer une transaction, avec Swagger
  @ApiOperation({ summary: 'Effectuer une transaction (CREDIT ou DEBIT)' })
  @ApiParam({ name: 'userId', description: 'ID de l’utilisateur' })
  @ApiResponse({ status: 201, description: 'Transaction réussie' })
  @ApiResponse({ status: 400, description: 'Erreur métier' })
  @ApiResponse({ status: 404, description: 'Utilisateur introuvable' })

  // La requette de qui permet de créer une transaction
  Transaction(
    @Param('userId') userId: string,
    @Body() dto: CreateTransactionDto,
  ) {
    return this.transactionService.createTransaction(userId, dto);
  }

  // La route qui permet d'éffectuer une transaction
  @Get('/user/:id')

  // Documentation Swagger pour lister les transactions d’un utilisateur
  @ApiOperation({ summary: 'Lister les transactions d’un utilisateur' })
  @ApiResponse({ status: 200, description: 'Liste des transactions' })

  // La requette  qui permet de lister toutes les transactions d’un utilisateur
  async getUserTransactions(@Param('id') id: string) {
    const user = await this.transactionService.getUserTransactions(id);
    return { user };
  }

  // La route qui permet de lister toutes les transactions
  @Get('/all')

  // Documentation Swagger pour lister toutes les transactions
  @ApiOperation({ summary: 'Lister toutes les transactions' })
  @ApiResponse({ status: 200, description: 'Liste de toutes les transactions' })

  // La requette qui permet de lister toutes les transactions
  async getTransactions() {
    const transaction = await this.transactionService.getAllTransactions();
    return { transaction };
  }
}
