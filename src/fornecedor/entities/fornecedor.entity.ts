import { Transform, TransformFnParams } from "class-transformer";
import { IsEmail, IsNotEmpty, Length } from "class-validator";
import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity({ name: "tb_fornecedores" }) // CREATE TABLE tb_fornecedores;
export class Fornecedor {

    @PrimaryGeneratedColumn() // PRIMARY KEY (id) AUTOINCREMENT;
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim()) // Remover espaços em branco I/F
    @IsNotEmpty({ message: "O Nome é Obrigatório" }) // Forçar digitação
    @Length(2, 255, { message: "O Nome deve ter entre 2 e 255 caracteres" })
    @Column({ length: 255, nullable: false }) //VARCHAR(255) NOT NULL
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: "O CNPJ do Fornecedor é Obrigatório" })
    @Length(14, 18, { message: "O CNPJ do Fornecedor deve ter entre 14 a 18 caracteres caracteres" })
    @Column({ length: 18, nullable: false, unique: true })
    cnpj: string;

    @Transform(({ value }: TransformFnParams) => value?.trim()) // remover espacos em branco - inicio e fim
    @IsNotEmpty({ message: "O Telefone do Fornecedor é Obrigatório" })
    @Length(8, 20, { message: "O Telefone do Fornecedor deve ter entre 8 a 20 caracteres" })
    @Column({ length: 20, nullable: false })
    telefone: string

    @Transform(({ value }: TransformFnParams) => value?.trim()) // remover espacos em branco - inicio e fim
    @IsEmail()
    @IsNotEmpty({ message: "O E-mail do Fornecedor é Obrigatório" })
    @Column({ length: 255, nullable: false, unique: true })
    email: string

    @CreateDateColumn() //Atualiza a data na criação
    data_cadastro: Date

    @ManyToMany(() => Produto, (produto) => produto.fornecedores, {
        onDelete: "CASCADE"
    })
    produtos: Produto[];
}