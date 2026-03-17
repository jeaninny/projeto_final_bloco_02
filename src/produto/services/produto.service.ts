import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Produto } from "../entities/produto.entity";
import { DeleteResult, Equal, ILike, LessThan, LessThanOrEqual, MoreThanOrEqual, Repository } from "typeorm";
import { CategoriaService } from "../../categoria/services/categoria.service";
import { FornecedorService } from "../../fornecedor/services/fornecedor.service";

@Injectable()
export class ProdutoService {

    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private readonly categoriaService: CategoriaService,
        private readonly fornecedorService: FornecedorService
    ) { }

    async findAll(): Promise<Produto[]> {
        // SELECT * FROM tb_produtos

        return this.produtoRepository.find({
            relations: {
                categoria: true,
                fornecedores: true
            }
        });
    }

    async findById(id: number): Promise<Produto> {
        // SELECT * FROM tb_produtos WHERE id = ?

        const produto = await this.produtoRepository.findOne({
            where: {
                id,
            },
            relations: {
                categoria: true,
                fornecedores: true
            }
        })
        if (!produto) {
            throw new HttpException("Produto não encontrado!", HttpStatus.NOT_FOUND)
        }
        return produto;

    }

    async findAllByNome(nome: string): Promise<Produto[]> {
        // SELECT * FROM tb_produtos WHERE nome LIKE '%?%'
        return this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`),
            },
            relations: {
                categoria: true,
                fornecedores: true
            }
        })
    }

    // CONSULTA EXTRA 1: Produtos fora do estoque

    async findAllOutOfStock(): Promise<Produto[]> {
        // SELECT * FROM tb_produtos WHERE estoque = 0

        return this.produtoRepository.find({
            where: {
                estoque: Equal(0),
            },
            relations: {
                categoria: true,
                fornecedores: true
            },
            order: {
                nome: "ASC", // Ordena por nome
            }
        })
    }

    // CONSULTA EXTRA 2: Produtos fora da validade

    async findAllExpiredProducts(): Promise<Produto[]> {
        // SELECT * FROM tb_produtos WHERE data_validade < data_atual

        return this.produtoRepository.find({
            where: {
                data_validade: LessThan(new Date()),
            },
            relations: {
                categoria: true,
                fornecedores: true
            },
            order: {
                data_validade: "ASC", // Ordena pelos produtos vencidos há mais tempo
            }
        })
    }


    // CONSULTA EXTRA 3: Produtos acima ou igual a determinado preço

    async findAllByPrecoMin(preco: number): Promise<Produto[]> {
        // SELECT * FROM tb_produtos WHERE preco >= ?

        return this.produtoRepository.find({
            where: {
                preco: MoreThanOrEqual(preco),
            },
            relations: {
                categoria: true,
                fornecedores: true
            },
            order: {
                preco: "ASC", // Ordena em ordem crescente de preco
            }
        })
    }

    // CONSULTA EXTRA 4: Produtos abaixo ou igual a determinado preço

    async findAllByPrecoMax(preco: number): Promise<Produto[]> {
        // SELECT * FROM tb_produtos WHERE preco <= ?
        return this.produtoRepository.find({
            where: {
                preco: LessThanOrEqual(preco),
            },
            relations: {
                categoria: true,
                fornecedores: true
            },
            order: {
                preco: "DESC", // Ordena em ordem decrescente de preco
            }
        })
    }


    async create(produto: Produto): Promise<Produto> {
        // Checa se foi passado id de Categoria e se a Categoria do Produto existe
        if (produto.categoria?.id) {
            await this.categoriaService.findById(produto.categoria.id);
        }

        // Checa o fornecedor do produto e se o fornecedor existe
        if (produto.fornecedores?.length > 0) {
            produto.fornecedores = await Promise.all(
                produto.fornecedores.map(fornecedor => this.fornecedorService.findById(fornecedor.id))
            )
        } else {
            throw new HttpException("O fornecedor é obrigatório!", HttpStatus.BAD_REQUEST);
        }

        // INSERT INTO tb_produtos (nome, preco, foto, estoque, data_validade, categoriaId?, fornecedorId?) VALUES (?, ?, ?, ?, ?, ?, ?);
        return await this.produtoRepository.save(produto);
    }

    async update(produto: Produto): Promise<Produto> {

        if (!produto.id || produto.id <= 0) {
            throw new HttpException("O ID do produto é inválido!", HttpStatus.BAD_REQUEST);
        }

        // Checa se o Produto existe
        const produtoAtual = await this.findById(produto.id);

        // Checa se foi passado id de Categoria e se a Categoria do Produto existe
        if (produto.categoria?.id) {
            await this.categoriaService.findById(produto.categoria.id);
        } else {
            produto.categoria = produtoAtual.categoria; // Mantém a categoria atual se não for passada uma nova
        }

        // Checa o fornecedor do produto e se o fornecedor existe
        if (produto.fornecedores?.length > 0) {
            produto.fornecedores = await Promise.all(
                produto.fornecedores.map(fornecedor => this.fornecedorService.findById(fornecedor.id))
            )
        } else {
            produto.fornecedores = produtoAtual.fornecedores;
        }

        // UPDATE tb_produtos
        // SET nome = ?
        // preco = ?
        // foto = ?
        // estoque = ?
        // data_validade = ?
        // categoriaId? = ?
        // fornecedorId? = ?
        // WHERE id = ?


        return await this.produtoRepository.save(produto);
    }

    async delete(id: number): Promise<DeleteResult> {

        // Checa se o Produto existe
        await this.findById(id);

        // DELETE tb_produtos WHERE id = ?
        return await this.produtoRepository.delete(id);
    }
}