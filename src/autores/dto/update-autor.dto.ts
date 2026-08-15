import { IsOptional, IsString, IsInt } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";  

export class updateAutorDto{

    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
        example: 'Machado de Assis 2',
        description:'Novo nome para o autor'
    })
    nome?: string;

    @IsString()
    @IsOptional()
     @ApiPropertyOptional({
        example: 'Brasieliro 2',
        description:'Nova nacionalidade para o autor'
    })
    nacionalidade?: string;

    @IsOptional()
    @IsInt()
    @ApiPropertyOptional({
        example: 1840,
        description: 'Novo ano de nascimento do autor'
    })   
    ano_nascimento?: number;

}