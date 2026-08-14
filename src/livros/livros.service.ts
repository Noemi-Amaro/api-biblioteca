import { Injectable, NotFoundException } from '@nestjs/common';
import { ResultSetHeader, RowDataPacket } from 'mysql2'; // ter retorno do banco de dados, confirmação (recurso da bd)      
import { DatabaseService } from 'src/database/database.service'; // acesso ao banco de dados
import { CreateLivroDto } from './dto/create-livro.dto'; // regras
import { updateLivroDto } from './dto/update-livro.dto';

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

    // O objetivo dessa função será a exibição de todos os livros cadastrados
    async listarTodos(){
        // A constante resultado terá armazenado todos os livros cadastrados na tabela 'livro' do banco de dados.
        const resultado = await this.databaseService.query(
            'SELECT* FROM livro'
        );
        return resultado;
    }

    // Realizará a busca de um livro através do ID gerado pelo banco de dados.
    async buscaPorId(id: number){
        // Executa uma consulta no banco de dados, buscando o livro que possui o ID informado.
        const resultado = await this.databaseService.query(
            'SELECT * FROM livro WHERE id= ? ', [id]
        ) as RowDataPacket[];

        // O RouDataPacket[] informa ao Typescript que o resultado da consulta será
        // tratado como uma lista de registros retornados pelo banco de dados.

        // Essa condição irá verificar se a consulta não encontrar nenhum livro.
        // Se a lista estiver vazia,seu tamanho (lenght) será igual a 0
        if (resultado.length === 0){
            // Interrompe a execução da requisição e retorna uma resposta HTTP 404 (Not Found), informando que o livro solicitado não foi encontrado.
            throw new NotFoundException(
                'Livro não encontrado'
            );
        }
        return resultado[0];
    }

    // Essa função será responsável por realizar a atualização dos livros já cadastrados
    // no banco de dados
    async atualizar(id: number, dados: updateLivroDto){
        // Antes de realizar a atualização, buscamos o livro pelo ID.
        //Caso o livro não exista, o método 'buscarPorId' já lança a exceção NotFound
        await this.buscaPorId(id);
    // Os sinais de ? representados nos valores que serão enviados no array logo abaixo
        await this.databaseService.query(
            'UPDATE livro SET titulo = ?, ano = ?, disponivel = ? WHERE id = ?',

            // Os valores são substituidos nos '?' na mesma ordem em que aparecem no
            // comando SQL. O 'id' não precisa dos dasos, pois é ele quem localiza o livro
            // que sera editado
            [dados.titulo, dados.autor, dados.ano, dados.disponivel, id]
        );
        // Se a atualização foi bem sucedida, o usuário visualizará a mensagem
        return {
            mensagem: 'Livro atualizado com sucesso'
        };

    }

    // Função responsável por deletar um livro cadastrado no banco de dados
    async remover(id:number){

        // Ante de realizar a exclusão, buscamos o livro pelo ID.
        // caso não seja encontrado, a função 'buscaPorId' já exibe a exceção NotFound
        await this.buscaPorId(id);

        //Executa o comando SQL de deleção.
        await this.databaseService.query(
            'DELETE FROM livro WHERE id = ?', [id]
        );

        // Localizado o ID, feita a exclusão do banco, o usuário visualizará a confirmação
        return {
            mensagem: 'Livro excluído com sucesso'
        };

    }
}
