import { Controller, Body, Post, Get,Param, ParseIntPipe } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { LivrosService } from './livros.service'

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
}

