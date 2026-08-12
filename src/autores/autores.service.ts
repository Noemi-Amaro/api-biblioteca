import { Injectable } from '@nestjs/common';
import { ResultSetHeader } from 'mysql2';   
import { DatabaseService } from 'src/database/database.service';  // acesso ao banco de dados  
import { CreateAutorDto } from './dto/create-autor.dto'; // regras


@Injectable()
export class AutoresService {
    constructor (private readonly databaseService: DatabaseService){}
    async criar ( createAutorDto : CreateAutorDto) {// recebendo o valor 
        const { nome, nacionalidade, ano_nascimento }= createAutorDto;

        // fará a inserção das informações no nosso banco de dados
        const sql = `  
        INSERT INTO autor (
        nome, nacionalidade, ano_nascimento
        )
        VALUES (?, ?, ?)
        `;

        // executa o INSERT
         const resultado = await this.databaseService.query(sql, [
            nome, nacionalidade
        ]) as ResultSetHeader;

        return {
            mensagem: 'Autor cadastrado com sucesso',
            autor: {
                // O insertId contém o ID gerado pelo banco com o auto incremento
                id: resultado.insertId,
                nome,
               nacionalidade,
               ano_nascimento
            }
        };
    }
}
