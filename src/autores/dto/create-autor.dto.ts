import { IsString, IsNotEmpty } from "class-validator";

export class CreateAutorDto {
    @IsString() // Tem que ser string
    @IsNotEmpty() // Não pode estar vazio
    nome: string;

    @IsString()
    @IsNotEmpty()
    nacionalidade: string;
}