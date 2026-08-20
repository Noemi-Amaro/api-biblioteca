import { Injectable, UnauthorizedException } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RowDataPacket } from 'mysql2';

import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
     //Nos permite utilizar as regras ditadas pelo dto
    constructor(private readonly databaseService: DatabaseService,
                private readonly jwtService: JwtService
    ){} //tirar o do dto

    async cadastrar(createUsuarioDto:CreateUsuarioDto){
        // Primeiro vamos receber os dados (nome, email e senha) passadas pela
        //regra do DTO
        const {nome, email, senha} = createUsuarioDto;

        //Aqui estamos gerando o Hash de senha
        // O número '10' representa o número de caminhos aos quais o hash usa para
        //construir a senha
        const senhaHash = await bcrypt.hash(senha,10);

        //salvamos o hash gerado, no banco de dados
        // Não salvamos a senha original enviada pelo usuário
        await this.databaseService.query(
            `INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)`, [nome, email, senhaHash]   
        );

        // Este retorno é a confirmação de que a inserção dos dados no banco foi bem sucedida
        return{
            mensagem : 'Usuário cadastrado com sucesso'
        };
    }

    // Função responsável por buscar o usuário no banco através do e-mail e realizar as validações
    async login(loginDto:LoginDto){
        // Realiza a consulta no banco buscando todos os usuários com email fornecido pelo usuario
        const resultado = await this.databaseService.query(
            'SELECT * FROM usuario  WHERE email = ?', [loginDto.email]
        ) as RowDataPacket[];

        // Testamos para ver se usuario existe no banco, caso não exista, retornamos uma mensagem de 'erro'
        if (resultado.length === 0){
            throw new UnauthorizedException('E-mail ou senha inválidos');
        }

        // Armazena o usuário encontrado dentro da constante 'usuario'
        const usuario = resultado[0];

        // Agora vamos usar o bcrypt.compare para testar se a senha informada pelo usuário para realizar o login é a mesma senha usada para o cadastro dele.
        const senhaValida = await bcrypt.compare(
            loginDto.senha, // senha do login
            usuario.senha  // senha do cadastro / usuario do banco
        );

        // Caso a senha fornecida não coincida com a senha registrada no cadastro, retornamos uma mensagem de 'erro'
        if(!senhaValida){ // ! = se eu não tiver uma senha válida
            throw new UnauthorizedException('E-mail ou senha inválidos');
        }

        // Informações que serão armazenada dentro do token (sendo neste caso o ID e o E-mail do usuário). Nós naõ passamos a senha
        // dele pelo token por questão de segurança.
        const payload = {
            sub: usuario.id, // subject -> sujeito
            email: usuario.email // email
        };

        // Gera o JWT utilizando o payload e a chave configurada
        const token = await this.jwtService.signAsync(payload); // vai ter o id e o email dentro do token

        // Se tudo correu bem até aqui, o login será realizado e junto será gerado e exibido o token
        // Lembrando que ele tem duração de 1h
        return {
            mensagem: 'Login realizado com sucesso',
            token
        }

    }
}
