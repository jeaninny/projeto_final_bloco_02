import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Fornecedor } from "./entities/fornecedor.entity";
import { FornecedorService } from "./services/fornecedor.service";
import { FornecedorController } from "./controllers/fornecedor.controller";

@Module({
    imports: [TypeOrmModule.forFeature([Fornecedor])],
    controllers: [FornecedorController],
    providers: [FornecedorService],
    exports: [FornecedorService],
})
export class FornecedorModule { }