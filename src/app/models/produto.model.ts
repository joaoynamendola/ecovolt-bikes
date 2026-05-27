export interface Produto {
  id?: number;
  nome: string;
  categoria: string;
  descricao: string;
  preco: number;
  potencia: string;
  bateria: string;
  autonomia: string;
  imagem: string;
  estoque: number;
  destaque: boolean;
  rating?: number;
  reviews?: number;
  criadoEm?: string;
}

export type ProdutoForm = Omit<Produto, 'id' | 'criadoEm'>;
