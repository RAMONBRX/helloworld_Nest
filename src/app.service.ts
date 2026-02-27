import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Olá Mundo!';
  }

  getTurma(): string {
    return 'A Turma Javascript 13 é TOP!';
  }
}
