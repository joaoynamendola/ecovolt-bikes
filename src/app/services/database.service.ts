import { Injectable } from '@angular/core';
import { Produto } from '../models/produto.model';

const DB_NAME = 'ecovolt-db';
const DB_VERSION = 1;
const STORE_NAME = 'produtos';

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  readonly sqliteSchema = `
    CREATE TABLE produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      categoria TEXT NOT NULL,
      descricao TEXT NOT NULL,
      preco REAL NOT NULL,
      potencia TEXT NOT NULL,
      bateria TEXT NOT NULL,
      autonomia TEXT NOT NULL,
      imagem TEXT,
      estoque INTEGER NOT NULL,
      destaque INTEGER NOT NULL DEFAULT 0,
      criadoEm TEXT NOT NULL
    );
  `;

  private dbPromise?: Promise<IDBDatabase>;

  init(): Promise<IDBDatabase> {
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, {
              keyPath: 'id',
              autoIncrement: true,
            });
            store.createIndex('nome', 'nome', { unique: false });
            store.createIndex('categoria', 'categoria', { unique: false });
          }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }

    return this.dbPromise;
  }

  async transaction<T>(
    mode: IDBTransactionMode,
    action: (store: IDBObjectStore) => IDBRequest<T> | void,
  ): Promise<T | undefined> {
    const db = await this.init();

    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, mode);
      const store = tx.objectStore(STORE_NAME);
      const request = action(store);
      let result: T | undefined;

      if (request) {
        request.onsuccess = () => {
          result = request.result;
        };
        request.onerror = () => reject(request.error);
      }

      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
    });
  }

  async seedIfEmpty(produtos: Produto[]): Promise<void> {
    const count = await this.transaction<number>('readonly', (store) => store.count());

    if (count && count > 0) {
      return;
    }

    const db = await this.init();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      produtos.forEach((produto) => store.add(produto));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async atualizarImagensPorNome(imagensPorNome: Record<string, string>): Promise<void> {
    const nomes = Object.keys(imagensPorNome);

    if (!nomes.length) {
      return;
    }

    const db = await this.init();

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const produtos = request.result ?? [];
        produtos.forEach((produto) => {
          const imagem = imagensPorNome[produto.nome];

          if (imagem && produto.imagem !== imagem) {
            store.put({ ...produto, imagem });
          }
        });
      };

      request.onerror = () => reject(request.error);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
}
