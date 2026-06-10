import { Controller, Get } from '@nestjs/common';

import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Get('users')
  async getUsers() {
    const users = await this.usersService.getUsers();

    return {
      success: true,
      count: users.length,
      users,
    };
  }
}