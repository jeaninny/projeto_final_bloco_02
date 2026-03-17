import { Transform, TransformFnParams } from "class-transformer";
import { IsInt, IsNotEmpty, IsNumber, IsPositive, Length, Min } from "class-validator";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { NumericTransformer } from "../../util/numeristransformer";
import { Fornecedor } from "../../fornecedor/entities/fornecedor.entity";

@Entity({ name: "tb_produtos" }) // CREATE TABLE tb_produtos;
export class Produto {

    @PrimaryGeneratedColumn() // PRIMARY KEY (id) AUTOINCREMENT;
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim()) // Remover espaços em branco I/F
    @IsNotEmpty({ message: "O Nome é Obrigatório" }) // Forçar digitação
    @Length(2, 255, { message: "O Nome deve ter entre 2 e 255 caracteres" })
    @Column({ length: 255, nullable: false }) //VARCHAR(255) NOT NULL
    nome: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty({ message: "O Preço é Obrigatório" }) //Força digitação
    @IsPositive()
    @Column({ nullable: false, type: "decimal", precision: 10, scale: 2, transformer: new NumericTransformer() })
    preco: number;

    @Transform(({ value }: TransformFnParams) => value?.trim()) //Remover espaços em branco I/F
    @IsNotEmpty({ message: "O Link da foto é Obrigatório" }) //Força digitação
    @Length(10, 255, { message: "O Link da foto deve ter entre 10 e 255 caracteres" })
    @Column({ length: 255, nullable: false }) //VARCHAR(255) NOT NULL
    foto: string;

    @Column({ type: "int", nullable: false, default: 0 })
    @IsInt()
    @Min(0)
    estoque: number;

    @IsNotEmpty()
    @Column({ type: "date", nullable: false })
    data_validade: Date

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: "CASCADE"
    })
    categoria: Categoria; // Chave estrangeira

    @JoinTable()
    @ManyToMany(() => Fornecedor, (fornecedor) => fornecedor.produtos, {
        onDelete: "CASCADE"
    })
    fornecedores: Fornecedor[]; // Chave estrangeira
    
}