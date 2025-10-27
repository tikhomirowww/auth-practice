import { Controller, Delete, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiParam } from '@nestjs/swagger';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { AuthType } from 'src/auth/enums/enum-type';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  public getUsers() {
    return this.usersService.getUsers();
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'The ID of the user to delete',
    example: 'f4a18c3d-64e8-4bc1-99c9-8b7b6f5a03a7',
  })
  public deleteUser(@Param() id: string) {
    return this.usersService.deleteUser(id);
  }
}
