import { Controller, Body, Post } from '@nestjs/common';
import { AuthService }from './auth.service';
import { CreateUsuarioDto} from './dto/create-usuario.dto'

@Controller('auth')
export class AuthController {
    constructor (private readonly authService: AuthService){}

    // Define o endpoint POST auth/cadastro
    @Post('cadastro')
    cadastrar(@Body() CreateUsuarioDto:CreateUsuarioDto){
        return this.authService.cadastrar(CreateUsuarioDto);
    }
}
