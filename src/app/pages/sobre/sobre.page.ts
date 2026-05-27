import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [IonicModule, NgFor, RouterLink],
})
export class SobrePage {
  tecnologias = ['Ionic Framework', 'Angular', 'IndexedDB como banco local', 'TypeScript', 'Ionicons'];

  estrutura = [
    'home: apresentacao e atalhos',
    'produtos: listagem, busca e cards',
    'produto-form: cadastro e edicao',
    'produto-detalhe: leitura e exclusao',
    'services: persistencia e regra de produtos',
  ];
}
