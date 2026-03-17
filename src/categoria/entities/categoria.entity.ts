import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, Length } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity({ name: "tb_categorias" }) // CREATE TABLE tb_categorias;
export class Categoria {

    @PrimaryGeneratedColumn() // PRIMARY KEY (id) AUTOINCREMENT;
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim()) // Remover espaços em branco I/F
    @IsNotEmpty({ message: "O Nome é Obrigatório" }) // Forçar digitação
    @Length(2, 100, { message: "O Nome deve ter entre 2 e 100 caracteres" })
    @Column({ length: 100, nullable: false }) //VARCHAR(100) NOT NULL
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim()) // Remover espaços em branco I/F
    @IsNotEmpty({ message: "A Descrição é Obrigatória" }) // Forçar digitação
    @Length(2, 255, { message: "A Descrição deve ter entre 2 e 255 caracteres" })
    @Column({ length: 255, nullable: false }) //VARCHAR(255) NOT NULL
    descricao: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produtos: Produto[]; // Array de retorno

}