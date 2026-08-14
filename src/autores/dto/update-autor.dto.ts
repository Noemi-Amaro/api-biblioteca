import { IsOptional, IsString, IsInt } from "class-validator";

export class updateAutorDto{

    @IsString()
    @IsOptional()
    nome?: string;

    @IsString()
    @IsOptional()
    nacionalidade?: string;

    @IsOptional()
    @IsInt()
    ano_nascimento?: number;

}