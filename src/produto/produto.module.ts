import { Module } from '@nestjs/common'; // <-- Importação Correta
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './entities/produto.entities';
import { ProdutoController } from './controllers/produto.controller';
import { ProdutoService } from './services/produto.service';
import { CategoriaModule } from '../categoria/categoria.module';

@Module({
  imports: [TypeOrmModule.forFeature([Produto]), CategoriaModule],
  providers: [ProdutoService],
  controllers: [ProdutoController],
  exports: [],
})
export class ProdutoModule {}
