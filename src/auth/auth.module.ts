import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { DatabaseModule } from 'src/database/database.module';
import { JwtModule } from '@nestjs/jwt'; //permite a criação do token
import { ConfigService } from '@nestjs/config'; // lê o .env , para ler a chave jwt secret
import { AuthGuard } from './auth.guard';
@Module({
  imports: [DatabaseModule,

    //configuração do jwt
    //Irá configurar o módulo JWT utilizando as informações que somente estarão disponíveis quando a aplicação iniciar.
    JwtModule.registerAsync({
      // Para configurarmos o JWT, precisamos acessar as variáveis do .ENV
      // Fazemos isso através da ConfigService
      inject:[ConfigService],
      // useFactory é a função responsável por fazer/montar a configuração do JWT
      useFactory: (configService: ConfigService) => ({ //funçao pronta do jwt: gera o token(useFactory)
        // Busca a chave de segurança que colocamos no .ENV para gerar o Token
        secret: configService.get<string>('JWT_SECRET'),
        // Define que os tokens gerados terão duração de apenas 1h (podemos alterar se quisermos)
        signOptions:{
          expiresIn: '1h'
        }
      })
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard],
  exports: [JwtModule, AuthGuard]
})
export class AuthModule {}
