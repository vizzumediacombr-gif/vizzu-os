import { Controller, Get } from '@nestjs/common';

@Controller('dashboard')
export class DashboardController {

  @Get()
  getDashboard() {
    return {
      success: true,
      message: 'Bem-vindo à API da Vizzu OS',
      data: {
        telasOnline: 0,
        telasOffline: 0,
        clientes: 0,
        playlists: 0,
      },
    };
  }

} 
