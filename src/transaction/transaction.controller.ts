import { Controller, Post, Param, Body, Get } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post(':userId')
  makeTransaction(
    @Param('userId') userId: string,
    @Body() dto: CreateTransactionDto,
  ) {
    return this.transactionService.createTransaction(userId, dto);
  }

  @Get('/user/:id')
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
