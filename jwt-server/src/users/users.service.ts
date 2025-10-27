import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  public async getUsers() {
    return await this.usersRepository.find();
  }

  public async findOneById(id: string) {
    return await this.usersRepository.findOne({ where: { id } });
  }

  public async deleteUser(id: string) {
    return await this.usersRepository.delete(id);
  }
}
