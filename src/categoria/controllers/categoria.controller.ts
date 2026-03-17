import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";
import { Categoria } from "../entities/categoria.entity";

@Controller("/categorias")
export class CategoriaController {

    constructor(
        private readonly categoriaService: CategoriaService
    ) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]> {
        return this.categoriaService.findAll();
    }

    // CONSULTA EXTRA EM CATEGORIA
    // Retorna um INNER JOIN para exibir apenas as categorias com produtos vinculados
    @Get("/com-produtos")
    @HttpCode(HttpStatus.OK)
    findAllComProdutos(): Promise<Categoria[]> {
        return this.categoriaService.findAllComProdutos();
    }

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(@Param("id", ParseIntPipe) id: number): Promise<Categoria> {
        return this.categoriaService.findById(id);
    }

    @Get("/nome/:nome")
    @HttpCode(HttpStatus.OK)
    findAllByNome(@Param("nome") nome: string): Promise<Categoria[]> {
        return this.categoriaService.findAllByNome(nome);
    }

    @Get("/descricao/:descricao")
    @HttpCode(HttpStatus.OK)
    findAllByDescricao(@Param("descricao") descricao: string): Promise<Categoria[]> {
        return this.categoriaService.findAllByDescricao(descricao);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() categoria: Categoria): Promise<Categoria> {
        return this.categoriaService.create(categoria);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() categoria: Categoria): Promise<Categoria> {
        return this.categoriaService.update(categoria);
    }

    @Delete("/:id")
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param("id", ParseIntPipe) id: number) {
        return this.categoriaService.delete(id);
    }
}