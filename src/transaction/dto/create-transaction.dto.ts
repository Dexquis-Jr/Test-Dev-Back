import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsPositive } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({
    example: 5000,
    description: 'Montant de la transaction',
  })
  @IsNumber()
  @IsPositive({ message: 'Le montant doit être positif' })
  montant: number;

  @ApiProperty({
    example: 'CREDIT',
    enum: ['CREDIT', 'DEBIT'],
  })
  @IsEnum(['CREDIT', 'DEBIT'])
  type: 'CREDIT' | 'DEBIT';
}
