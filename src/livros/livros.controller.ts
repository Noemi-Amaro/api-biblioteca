import { Controller, Body, Post, Get,Param, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { LivrosService } from './livros.service'
import { updateLivroDto } from './dto/update-livro.dto';

@Controller('livros')
export class LivrosController {
    // Injetamos o LivrosService como dependência para o controller acessar
    constructor (private readonly livrosService : LivrosService) {}

    // Define o endpoint POST/livros
    @Post()
    criar(@Body() createLivroDto : CreateLivroDto){
        // O @Body captura os dados enviados no corpo da requisição
        // O DTO define como esses dados deverão ser validados.
        return this.livrosService.criar(createLivroDto);
    }

    // Define o endpoint GET/livros
    @Get()
    listarTodos(){
        return this.livrosService.listarTodos();
    }

    // Define o endpoint GET/livros/:id
     @Get(':id')
    buscaPorId(
        @Param('id', ParseIntPipe) id: number
    ) {
        return this.livrosService.buscaPorId(id);
    }

    //13/08/2026
    // Define o endpoint PUT livros/:id
    @Put(':id')
    atualizar(
        @Param('id') id: number, @Body() dados:updateLivroDto){
        return this.livrosService.atualizar(id, dados);
    }

    // Define o endpoint DELETE /livros/:id
    @Delete(':id')
        remover(@Param('id') id:number){
            return this.livrosService.remover(id);

        }
}

