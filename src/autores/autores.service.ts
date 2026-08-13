import { Injectable, NotFoundException } from '@nestjs/common';
import { ResultSetHeader, RowDataPacket } from 'mysql2';   
import { DatabaseService } from 'src/database/database.service';  // acesso ao banco de dados  
import { CreateAutorDto } from './dto/create-autor.dto'; // regras
import { NotFoundError } from 'rxjs';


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
            nome, nacionalidade, ano_nascimento
        ]) as ResultSetHeader;

        return {
            mensagem: 'Autor cadastrado com sucesso',
            autor: {
                // O insertId contém o ID gerado pelo banco com o auto incremento
                id: resultado.insertId, // ele cria um resultado esperado do banco de dados
                nome,
               nacionalidade,
               ano_nascimento
            }
        };
    }

    // 12/08/2026
    async listarTodos(){
        const resultado = await this.databaseService.query(
            'SELECT * FROM autor'
        );
        return resultado;

    }

    async buscarPorId(id: number){
        const resultado = await this.databaseService.query(
            'SELECT * FROM autor WHERE id = ?', [id]
        ) as RowDataPacket[];

        if (resultado.length === 0){
            throw new NotFoundException(
                'Autor não encontrado'
            ); 
        }
         return resultado[0];
    }
}
