import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // La route qui permet d'éffectuer une transaction
  @Post()

  // Cette partie conssiste à documenter automatiquement
  @ApiOperation({ summary: 'Créer un nouvel utilisateur' })
  @ApiResponse({ status: 201, description: 'Utilisateur créé avec succès' })
  @ApiResponse({
    status: 409,
    description: 'Conflit - Numéro de téléphone existe déjà ou nom manquant',
  })

  // La requette qui permet de créer un utilisateur
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }
}
