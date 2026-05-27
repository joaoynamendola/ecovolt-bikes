import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';

type Caracteristica = {
  icone: string;
  titulo: string;
  imagem: string;
  texto: string;
};

type Avaliacao = {
  iniciais: string;
  nome: string;
  texto: string;
  destaque: string;
};

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterLink, NgFor, NgIf, NgClass],
})
export class HomePage {
  indicadores = [
    {
      valor: 'Zero Emissões',
      rotulo: 'Contribua com o meio ambiente sem abrir mão da praticidade.',
    },
    {
      valor: 'Autonomia',
      rotulo: 'Baterias de alta performance para percursos de até 65 km.',
    },
    {
      valor: 'Garantia Total',
      rotulo: '1 ano de garantia em todos os componentes elétricos.',
    },
  ];

  caracteristicas: Caracteristica[] = [
    {
      icone: 'acelerador',
      titulo: 'Acelerador',
      imagem: 'assets/feature-acelerador.png',
      texto: 'Opção de acelerador disponível, dando mais liberdade para escolher como pedalar.',
    },
    {
      icone: 'motor',
      titulo: 'Motor central de até 1000w',
      imagem: 'assets/feature-motor.png',
      texto: 'Motor central de até 1000w com resposta progressiva para subidas, retomadas e trajetos urbanos.',
    },
    {
      icone: 'velocidade',
      titulo: '32km/h velocidade',
      imagem: 'assets/feature-velocidade.png',
      texto: 'Velocidade assistida de até 32km/h para deslocamentos mais ágeis e estáveis.',
    },
    {
      icone: 'bateria',
      titulo: 'Bateria de lítio',
      imagem: 'assets/feature-bateria.png',
      texto: 'Bateria de lítio removível, prática para recarregar e preparada para o uso diário.',
    },
    {
      icone: 'cambio',
      titulo: 'Câmbio',
      imagem: 'assets/feature-cambio.png',
      texto: 'Câmbio preciso para adaptar a pedalada ao terreno com conforto e controle.',
    },
    {
      icone: 'autonomia',
      titulo: '65km* autonomia',
      imagem: 'assets/feature-autonomia.png',
      texto:
        '*Autonomia alcançada nas seguintes condições:\n\nPeso do ciclista: 80 kg\nCalibragem dos pneus: 55 psi\nVelocidade média: 16 km/h\nTemperatura ambiente: 25ºC\nBateria: 100% carregada (sinalização verde no LED do carregador)',
    },
  ];

  caracteristicaSelecionada: Caracteristica | null = null;
  avaliacaoAtual = 0;
  animacaoAvaliacoes = '';
  animandoAvaliacoes = false;

  avaliacoes: Avaliacao[] = [
    {
      iniciais: 'MC',
      nome: 'Marcos Cesar',
      texto: 'Estou muito satisfeito com o investimento em vários aspectos. A EcoVolt conseguiu desenvolver',
      destaque: 'uma ótima bike, com boa relação de custo benefício.',
    },
    {
      iniciais: 'RM',
      nome: 'Robson Magalhães',
      texto: 'Tenho usado a bike para ir ao trabalho. Tem sido uma experiência muito boa, e os colegas sempre perguntam o que estou achando.',
      destaque: 'Acaba virando uma propaganda.',
    },
    {
      iniciais: 'G',
      nome: 'Guilherme',
      texto: 'Uso diariamente para ir ao trabalho e até hoje não encontrei qualquer ladeira que não consegui subir.',
      destaque: 'O suporte da EcoVolt também é muito bom.',
    },
    {
      iniciais: 'AF',
      nome: 'Ana Ferreira',
      texto: 'A bike mudou minha rotina. Consigo resolver tudo perto de casa sem depender do carro e ainda pedalo com conforto.',
      destaque: 'Foi uma escolha prática e econômica.',
    },
  ];

  get avaliacoesVisiveis() {
    return [0, 1, 2].map((offset) => this.avaliacoes[(this.avaliacaoAtual + offset) % this.avaliacoes.length]);
  }

  abrirCaracteristica(item: Caracteristica) {
    this.caracteristicaSelecionada = item;
  }

  fecharCaracteristica() {
    this.caracteristicaSelecionada = null;
  }

  avaliacaoAnterior() {
    this.animarAvaliacoes('anterior');
  }

  proximaAvaliacao() {
    this.animarAvaliacoes('proxima');
  }

  private animarAvaliacoes(direcao: 'anterior' | 'proxima') {
    if (this.animandoAvaliacoes) {
      return;
    }

    this.animandoAvaliacoes = true;
    this.animacaoAvaliacoes = direcao === 'proxima' ? 'avaliacoes__lista--sai-esquerda' : 'avaliacoes__lista--sai-direita';

    window.setTimeout(() => {
      this.avaliacaoAtual =
        direcao === 'proxima'
          ? (this.avaliacaoAtual + 1) % this.avaliacoes.length
          : (this.avaliacaoAtual - 1 + this.avaliacoes.length) % this.avaliacoes.length;

      this.animacaoAvaliacoes =
        direcao === 'proxima' ? 'avaliacoes__lista--entra-direita' : 'avaliacoes__lista--entra-esquerda';

      window.setTimeout(() => {
        this.animacaoAvaliacoes = '';
        this.animandoAvaliacoes = false;
      }, 220);
    }, 220);
  }
}
