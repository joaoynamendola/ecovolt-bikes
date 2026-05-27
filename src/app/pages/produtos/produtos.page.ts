import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Produto } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.page.html',
  styleUrls: ['./produtos.page.scss'],
  standalone: true,
  imports: [IonicModule, NgFor, NgIf, RouterLink, FormsModule, CurrencyPipe],
})
export class ProdutosPage implements OnInit {
  produtos: Produto[] = [];
  termoBusca = '';
  categoriaSelecionada = 'Todos';
  readonly categoriasFiltro = ['Todos', 'Urbanas', 'Mountain', 'Speed'];

  constructor(private produtoService: ProdutoService) {}

  async ngOnInit(): Promise<void> {
    await this.carregar();
  }

  async ionViewWillEnter(): Promise<void> {
    await this.carregar();
  }

  get produtosFiltrados(): Produto[] {
    const termo = this.termoBusca.trim().toLowerCase();

    return this.produtos.filter((produto) => {
      const conteudo = [
        produto.nome,
        produto.categoria,
        produto.descricao,
        produto.potencia,
        produto.autonomia,
      ]
        .join(' ')
        .toLowerCase();

      const correspondeBusca = !termo || conteudo.includes(termo);
      const correspondeCategoria =
        this.categoriaSelecionada === 'Todos' ||
        this.categoriaDoProduto(produto) === this.categoriaSelecionada;

      return correspondeBusca && correspondeCategoria;
    });
  }

  selecionarCategoria(categoria: string): void {
    this.categoriaSelecionada = categoria;
  }

  private async carregar(): Promise<void> {
    this.produtos = await this.produtoService.listar();
  }

  private categoriaDoProduto(produto: Produto): string {
    if (produto.nome === 'EcoVolt Vision 1000') {
      return 'Speed';
    }

    if (produto.nome === 'EcoVolt Compact Fold' || produto.nome === 'EcoVolt Sport 500') {
      return 'Urbanas';
    }

    return produto.categoria;
  }
}
