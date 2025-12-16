import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Dexquis', description: 'nom de l’utilisateur' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  @IsString()
  nom: string;

  @ApiProperty({
    example: 'dexquis@example.com',
    description: 'email de l’utilisateur',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '0123456789',
    description: 'numéro de téléphone de l’utilisateur',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  phone: string;
}
