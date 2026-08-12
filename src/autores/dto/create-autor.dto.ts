import { IsString, IsNotEmpty, IsInt, Min } from "class-validator";

export class CreateAutorDto {
    @IsString() // Tem que ser string
    @IsNotEmpty() // Não pode estar vazio
    nome: string;

    @IsString()
    @IsNotEmpty()
    nacionalidade: string;

    @IsInt()
    @Min(0)
    ano_nascimento: number;
}