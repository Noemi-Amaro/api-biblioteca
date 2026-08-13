import { Controller, Body, Post, Get, ParseIntPipe, Param} from '@nestjs/common';
import { CreateAutorDto } from './dto/create-autor.dto';
import { AutoresService } from './autores.service';                         

@Controller('autores')
export class AutoresController {

    // Injetamos o AutoresService como dependência para o controller acessar
    constructor ( private readonly autoresService : AutoresService) {}

    @Post ()
    criar (@Body() createAutorDto : CreateAutorDto){
        return this.autoresService.criar(createAutorDto);
    };

    @Get()
    listarTodos(){
        return this.autoresService.listarTodos();
    }

    @Get(':id')
    buscarPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.autoresService.buscarPorId(id);
    }

}