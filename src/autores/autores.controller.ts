import { Controller, Body, Post, Get, ParseIntPipe, Param, Put, Delete, UseGuards} from '@nestjs/common';
import { CreateAutorDto } from './dto/create-autor.dto';
import { AutoresService } from './autores.service';    
import { updateAutorDto } from './dto/update-autor.dto';  
import { ApiTags, ApiResponse, ApiOperation, ApiBearerAuth } from '@nestjs/swagger'                      
import { AuthGuard } from 'src/auth/auth.guard';

@ApiTags('Autores') // coloca uma tag chamada autores

@Controller('autores')
export class AutoresController {

    // Injetamos o AutoresService como dependência para o controller acessar
    constructor ( private readonly autoresService : AutoresService) {}

    @Post ()
    @ApiOperation({
        summary: 'Cadastrar um novo autor'
    })
    @ApiResponse ({
        status: 201,
        description: 'Autor cadastrado'
    })
    @ApiResponse ({
        status: 404,
        description: 'Autor não cadastrado'
    })

    //@UseGuards(AuthGuard) // Bloqueia o cadastro para usuários não autenticados}
    //@ApiBearerAuth()
    criar (@Body() createAutorDto : CreateAutorDto){
        return this.autoresService.criar(createAutorDto);
    };

    //---------------------------------------------------------------------------
    @Get()
    @ApiOperation({
        summary: 'Retorna todos os autores cadastrados'
    })
    @ApiResponse({
        status: 201,
        description: 'Lista de autores retornados com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possível retornar a lista de autores'
    })
    listarTodos(){
        return this.autoresService.listarTodos();
    }

    //----------------------------------------------------------------------------
    @Get(':id')
     @ApiOperation({
        summary: 'Localizar autor pelo ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor encontrado'
    })
    @ApiResponse({
        status: 404,
        description: 'Autor não encontrado'
    })
    buscarPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.autoresService.buscarPorId(id);
    }

    //------------------------------------------------------------------------------
    @Put(':id')
    @ApiOperation({
        summary: 'Atualizar autor pelo ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor atualizado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possível atualizar o autor'
    })
    atualizar(@Param('id', ParseIntPipe) id: number, @Body() dados:updateAutorDto){
                return this.autoresService.atualizar(id, dados);
            }

    //----------------------------------------------------------------------------------
    @Delete(':id')
    @ApiOperation({
        summary: 'Remover um autor por ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor removido com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possível remover o autor'
    })
        remover(@Param('id',  ParseIntPipe) id:number){
            return this.autoresService.remover(id);

        }        
}