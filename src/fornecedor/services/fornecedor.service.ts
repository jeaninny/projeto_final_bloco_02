import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Fornecedor } from "../entities/fornecedor.entity";

@Injectable()
export class FornecedorService {

    constructor(
        @InjectRepository(Fornecedor)
        private fornecedorepository: Repository<Fornecedor>,
    ) { }

    async findAll(): Promise<Fornecedor[]> {
        // SELECT * FROM tb_fornecedores
        return this.fornecedorepository.find({
            relations: {
                produtos: true
            }
        });
    }

    async findById(id: number): Promise<Fornecedor> {
        // SELECT * FROM tb_fornecedores WHERE id = ?;

        const fornecedor = await this.fornecedorepository.findOne({
            where: {
                id,
            },
            relations: {
                produtos: true
            }
        });
        if (!fornecedor) {
            throw new HttpException("Fornecedor não encontrado!", HttpStatus.NOT_FOUND)
        }
        return fornecedor;
    }

    async findAllByNome(nome: string): Promise<Fornecedor[]> {
        // SELECT * FROM tb_fornecedores WHERE nome LIKE '%?%'
        return this.fornecedorepository.find({
            where: {
                nome: ILike(`%${nome}%`),
            },
            relations: {
                produtos: true
            }
        })
    }

    async create(fornecedor: Fornecedor): Promise<Fornecedor> {

        // Verifica se já existe fornecedor com o e-mail cadastrado
        const fornecedorExistente = await this.fornecedorepository.findOne({
            where: {
                cnpj: fornecedor.cnpj
            }
        })

        if (fornecedorExistente) {
            throw new HttpException("Fornecedor já cadastrado!", HttpStatus.BAD_REQUEST)
        }

        // INSERT INTO tb_fornecedores (nome, cnpj, telefone, email) VALUES (?, ?, ?, ?);
        return await this.fornecedorepository.save(fornecedor);
    }

    async update(fornecedor: Fornecedor): Promise<Fornecedor> {

        if (!fornecedor.id || fornecedor.id <= 0) {
            throw new HttpException("O ID do Fornecedor é inválido!", HttpStatus.BAD_REQUEST);
        }

        await this.findById(fornecedor.id);

        // Verifica se já existe fornecedor com o e-mail cadastrado
        const fornecedorExistente = await this.fornecedorepository.findOne({
            where: {
                cnpj: fornecedor.cnpj
            }
        })

        // Se o CNPJ já estiver cadastrado

        if (fornecedorExistente && fornecedorExistente.id !== fornecedor.id) {
            throw new HttpException("CNPJ já cadastrado!", HttpStatus.BAD_REQUEST)
        }

        // UPDATE tb_fornecedores
        // SET nome = ? 
        // SET cnpj = ? 
        // SET telefone = ? 
        // SET email = ? 
        // WHERE id = ?;   
        return await this.fornecedorepository.save(fornecedor);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);

        // DELETE tb_fornecedores WHERE id = ?
        return await this.fornecedorepository.delete(id);
    }
}