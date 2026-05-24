import { Controller, Get, Req } from '@nestjs/common';
import { AdminService } from './admins.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('users')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}
  @Get('all')
  getAll(@Req() req: Request) {
    return this.adminService.getAll(req);
  }
}
