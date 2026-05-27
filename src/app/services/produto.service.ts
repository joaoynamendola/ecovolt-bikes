import { Injectable } from '@angular/core';
import { Produto, ProdutoForm } from '../models/produto.model';
import { DatabaseService } from './database.service';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  private avaliacoesInicializadas = false;
  private readonly produtosIniciais: Produto[] = [
    {
      nome: 'EcoVolt Sport 500',
      categoria: 'Urbana',
      descricao: 'Bicicleta eletrica para deslocamentos diarios, com motor eficiente e bateria removivel.',
      preco: 3499,
      potencia: '500W',
      bateria: '48V 18Ah',
      autonomia: 'Ate 45 km',
      imagem: 'https://i.ibb.co/Q3Bnv9gS/5231c05e-9d87-4864-b77a-a72c3b909cce-2.png',
      estoque: 6,
      destaque: true,
      rating: this.gerarRating(),
      reviews: this.gerarReviews(),
      criadoEm: new Date().toISOString(),
    },
    {
      nome: 'EcoVolt Vision 1000',
      categoria: 'Performance',
      descricao: 'Modelo potente para trajetos longos, subidas e uso urbano intenso.',
      preco: 5899,
      potencia: '1000W',
      bateria: '60V 20Ah',
      autonomia: 'Ate 65 km',
      imagem: 'https://i.ibb.co/b5x6SCtd/c4119a95-a8de-4e4e-992c-86c1051abe93.png',
      estoque: 3,
      destaque: true,
      rating: this.gerarRating(),
      reviews: this.gerarReviews(),
      criadoEm: new Date().toISOString(),
    },
    {
      nome: 'EcoVolt Compact Fold',
      categoria: 'Dobravel',
      descricao: 'Bicicleta dobravel compacta para pequenos espacos, transporte publico e apartamentos.',
      preco: 4290,
      potencia: '350W',
      bateria: '36V 12Ah',
      autonomia: 'Ate 35 km',
      imagem: 'https://i.ibb.co/jv1tC8Kf/663b0ef5-48c2-425d-9859-733439ff6b3a-1.png',
      estoque: 8,
      destaque: false,
      rating: this.gerarRating(),
      reviews: this.gerarReviews(),
      criadoEm: new Date().toISOString(),
    },
  ];

  constructor(private database: DatabaseService) {}

  async inicializar(): Promise<void> {
    await this.database.seedIfEmpty(this.produtosIniciais);
    await this.atualizarAvaliacoesSimuladas();

    const imagensPorNome = this.produtosIniciais.reduce<Record<string, string>>((imagens, produto) => {
      imagens[produto.nome] = produto.imagem;
      return imagens;
    }, {});

    await this.database.atualizarImagensPorNome(imagensPorNome);
  }

  async listar(): Promise<Produto[]> {
    await this.inicializar();
    const produtos = await this.database.transaction<Produto[]>('readonly', (store) => store.getAll());
    return (produtos ?? []).sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
  }

  async buscarPorId(id: number): Promise<Produto | undefined> {
    await this.inicializar();
    return this.database.transaction<Produto>('readonly', (store) => store.get(id));
  }

  async criar(produto: ProdutoForm): Promise<void> {
    await this.database.transaction<IDBValidKey>('readwrite', (store) =>
      store.add({
        ...produto,
        preco: Number(produto.preco),
        estoque: Number(produto.estoque),
        destaque: Boolean(produto.destaque),
        rating: this.gerarRating(),
        reviews: this.gerarReviews(),
        criadoEm: new Date().toISOString(),
      }),
    );
  }

  async atualizar(id: number, produto: ProdutoForm): Promise<void> {
    const atual = await this.buscarPorId(id);

    if (!atual) {
      return;
    }

    await this.database.transaction<IDBValidKey>('readwrite', (store) =>
      store.put({
        ...atual,
        ...produto,
        id,
        preco: Number(produto.preco),
        estoque: Number(produto.estoque),
        destaque: Boolean(produto.destaque),
      }),
    );
  }

  async excluir(id: number): Promise<void> {
    await this.database.transaction<undefined>('readwrite', (store) => store.delete(id));
  }

  private async atualizarAvaliacoesSimuladas(): Promise<void> {
    if (this.avaliacoesInicializadas) {
      return;
    }

    const produtos = await this.database.transaction<Produto[]>('readonly', (store) => store.getAll());

    if (!produtos?.length) {
      this.avaliacoesInicializadas = true;
      return;
    }

    await this.database.transaction<undefined>('readwrite', (store) => {
      produtos.forEach((produto) => {
        store.put({
          ...produto,
          rating: this.gerarRating(),
          reviews: this.gerarReviews(),
        });
      });
    });

    this.avaliacoesInicializadas = true;
  }

  private gerarRating(): number {
    return Number((4.5 + Math.random() * 0.5).toFixed(1));
  }

  private gerarReviews(): number {
    return Math.floor(45 + Math.random() * 256);
  }
}
