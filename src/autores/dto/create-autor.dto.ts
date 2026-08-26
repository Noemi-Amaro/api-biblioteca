import { IsString, IsNotEmpty, IsInt, Min, IsPositive } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";  

export class CreateAutorDto {
    @IsString() // Tem que ser string
    @IsNotEmpty() // Não pode estar vazio
    @ApiProperty({
        example: 'Machado de Assis',
        description: 'Nome do autor'
    })
    nome: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        example: 'Brasileiro',
        description: 'Nacionalidade do autor'
    })
    nacionalidade: string;

    @IsInt()
    //@Min(0)
    @IsPositive()
    @ApiProperty({
        example: 1839,
        description: 'Ano de nascimento do autor'
    })
    ano_nascimento: number;
}