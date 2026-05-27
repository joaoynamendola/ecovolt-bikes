import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./pages/produtos/produtos.page').then((m) => m.ProdutosPage),
  },
  {
    path: 'produtos/novo',
    loadComponent: () =>
      import('./pages/produto-form/produto-form.page').then((m) => m.ProdutoFormPage),
  },
  {
    path: 'produtos/:id',
    loadComponent: () =>
      import('./pages/produto-detalhe/produto-detalhe.page').then((m) => m.ProdutoDetalhePage),
  },
  {
    path: 'produtos/:id/editar',
    loadComponent: () =>
      import('./pages/produto-form/produto-form.page').then((m) => m.ProdutoFormPage),
  },
  {
    path: 'sobre',
    loadComponent: () =>
      import('./pages/sobre/sobre.page').then((m) => m.SobrePage),
  },
  {
    path: 'bicicletas',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
];
