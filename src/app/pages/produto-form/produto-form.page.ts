import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { ProdutoForm } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-form',
  templateUrl: './produto-form.page.html',
  styleUrls: ['./produto-form.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, NgIf, RouterLink],
})
export class ProdutoFormPage implements OnInit {
  produto: ProdutoForm = this.novoProduto();
  editando = false;
  produtoId?: number;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService,
    private toastController: ToastController,
  ) {}

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    const produto = await this.produtoService.buscarPorId(id);

    if (produto) {
      this.produtoId = id;
      this.editando = true;
      this.produto = {
        nome: produto.nome,
        categoria: produto.categoria,
        descricao: produto.descricao,
        preco: produto.preco,
        potencia: produto.potencia,
        bateria: produto.bateria,
        autonomia: produto.autonomia,
        imagem: produto.imagem,
        estoque: produto.estoque,
        destaque: produto.destaque,
      };
    }
  }

  async salvar(): Promise<void> {
    this.erro = this.validar();

    if (this.erro) {
      return;
    }

    if (this.editando && this.produtoId) {
      await this.produtoService.atualizar(this.produtoId, this.produto);
      await this.exibirMensagem('Produto atualizado com sucesso.');
      await this.router.navigate(['/produtos', this.produtoId]);
      return;
    }

    await this.produtoService.criar(this.produto);
    await this.exibirMensagem('Produto cadastrado com sucesso.');
    await this.router.navigate(['/produtos']);
  }

  private validar(): string {
    if (!this.produto.nome.trim()) return 'Informe o nome da bicicleta.';
    if (!this.produto.categoria.trim()) return 'Informe a categoria.';
    if (!this.produto.descricao.trim()) return 'Informe a descricao.';
    if (!this.produto.preco || this.produto.preco <= 0) return 'Informe um preco valido.';
    if (!this.produto.potencia.trim()) return 'Informe a potencia.';
    if (!this.produto.bateria.trim()) return 'Informe a bateria.';
    if (!this.produto.autonomia.trim()) return 'Informe a autonomia.';
    if (!this.produto.imagem.trim()) return 'Informe uma URL de imagem.';
    if (this.produto.estoque < 0) return 'O estoque nao pode ser negativo.';
    return '';
  }

  private async exibirMensagem(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 1800,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();
  }

  private novoProduto(): ProdutoForm {
    return {
      nome: '',
      categoria: 'Urbana',
      descricao: '',
      preco: 0,
      potencia: '',
      bateria: '',
      autonomia: '',
      imagem: '',
      estoque: 1,
      destaque: false,
    };
  }
}
