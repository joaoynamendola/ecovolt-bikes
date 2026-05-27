import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, NgIf } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AlertController, IonicModule, ToastController } from '@ionic/angular';
import { Produto } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.page.html',
  styleUrls: ['./produto-detalhe.page.scss'],
  standalone: true,
  imports: [IonicModule, NgIf, RouterLink, CurrencyPipe],
})
export class ProdutoDetalhePage implements OnInit {
  produto?: Produto;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService,
    private alertController: AlertController,
    private toastController: ToastController,
  ) {}

  async ngOnInit(): Promise<void> {
    await this.carregar();
  }

  async ionViewWillEnter(): Promise<void> {
    await this.carregar();
  }

  async confirmarExclusao(): Promise<void> {
    if (!this.produto?.id) {
      return;
    }

    const alert = await this.alertController.create({
      header: 'Excluir produto',
      message: `Deseja excluir ${this.produto.nome}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => this.excluir(),
        },
      ],
    });

    await alert.present();
  }

  private async excluir(): Promise<void> {
    if (!this.produto?.id) {
      return;
    }

    await this.produtoService.excluir(this.produto.id);
    const toast = await this.toastController.create({
      message: 'Produto excluido.',
      duration: 1600,
      color: 'secondary',
    });
    await toast.present();
    await this.router.navigate(['/produtos']);
  }

  private async carregar(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = id ? await this.produtoService.buscarPorId(id) : undefined;
  }
}
