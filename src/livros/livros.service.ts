import { Injectable } from '@nestjs/common';
import { ResultSetHeader } from 'mysql2'; // ter retorno do banco de dados, confirmação (recurso da bd)      
import { DatabaseService } from 'src/database/database.service'; // acesso ao banco de dados
import { CreateLivroDto } from './dto/create-livro.dto'; // regras

@Injectable()
export class LivrosService {
    // Injetamos o DatabaseService dentro do LivrosService,
    // Assim não precisamos criar manualmente uma instancia de outra classe
    constructor (private readonly databaseService: DatabaseService){}

    async criar (createLivroDto : CreateLivroDto) {
        // Aqui estamos desestruturando o DTO para que nós recebamos os valores
        const { titulo, autor, ano, disponivel } = createLivroDto;

        // O comando SQL que fará a inserção das informações no nosso banco de dados
        const sql = `
        INSERT INTO livro(
        titulo, autor, ano, disponivel
        )
        VALUES (?, ?, ?, ?)
        `;

        // Executa o INSERT  e informa para nós o tipo esperado do resultado
        const resultado = await this.databaseService.query(sql, [
            titulo, autor, ano, disponivel
        ]) as ResultSetHeader;

        // Retorna uma resposta mais amigável para o usuário de confirmação
        return {
            mensagem: 'Livro cadastrado com sucesso',
            livro: {
                // O insertId contém o ID gerado pelo banco com o auto incremento
                id: resultado.insertId,
                titulo,
                autor,
                ano,
                disponivel
            }
        };
    }
}
