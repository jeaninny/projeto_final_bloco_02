import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseFloatPipe, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../services/produto.service";
import { Produto } from "../entities/produto.entity";

@Controller("/produtos")
export class ProdutoController {

    constructor(
        private readonly produtoService: ProdutoService
    ) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]> {
        return this.produtoService.findAll();
    }

    // CONSULTA EXTRA 1: Produtos fora do estoque
    @Get("/sem-estoque")
    @HttpCode(HttpStatus.OK)
    findAllOutofStock(): Promise<Produto[]> {
        return this.produtoService.findAllOutOfStock();
    }

    // CONSULTA EXTRA 2: Produtos fora da validade
    @Get("/vencidos")
    @HttpCode(HttpStatus.OK)
    findAllExpiredProducts(): Promise<Produto[]> {
        return this.produtoService.findAllExpiredProducts();
    }

    @Get("/nome/:nome")
    @HttpCode(HttpStatus.OK)
    findAllByNome(@Param("nome") nome: string): Promise<Produto[]> {
        return this.produtoService.findAllByNome(nome);
    }

    // CONSULTA EXTRA 3: Produtos acima ou igual a determinado preço
    @Get("/preco_maior/:preco")
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMin(@Param("preco", ParseFloatPipe) preco: number): Promise<Produto[]> {
        return this.produtoService.findAllByPrecoMin(preco);
    }

    // CONSULTA EXTRA 4: Produtos abaixo ou igual a determinado preço
    @Get("/preco_menor/:preco")
    @HttpCode(HttpStatus.OK)
    findAllByPrecoMax(@Param("preco", ParseFloatPipe) preco: number): Promise<Produto[]> {
        return this.produtoService.findAllByPrecoMax(preco);
    }

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(@Param("id", ParseIntPipe) id: number): Promise<Produto> {
        return this.produtoService.findById(id);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto)
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.update(produto)
    }

    @Delete("/:id")
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param("id", ParseIntPipe) id: number) {
        return this.produtoService.delete(id);
    }
}