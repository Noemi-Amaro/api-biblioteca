import { Controller, Body, Post } from '@nestjs/common';
import { CreateAutorDto } from './dto/create-autor.dto';
import { AutoresService } from './autores.service';                         

@Controller('autores')
export class AutoresController {

    // Injetamos o AutoresService como dependência para o controller acessar
    constructor ( private readonly autoresService : AutoresService) {}

    @Post ()
    criar (@Body() createAutorDto : CreateAutorDto){
        return this.autoresService.criar(createAutorDto);
    }
}
