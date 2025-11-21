//
function Injectable(_metadata?: any) {
  return function (_constructor: any) {
    /* no-op */
  };
}

type Signal<T> = {
  (): T;
  asReadonly(): Signal<T>;
  update(updater: ((value: T) => T) | T): void;
};

function signal<T>(initial: T): Signal<T> {
  let value = initial;
  const fn: any = () => value;
  fn.asReadonly = () => fn;
  fn.update = (updater: any) => {
    value = typeof updater === 'function' ? updater(value) : updater;
  };
  return fn as Signal<T>;
}
export interface Product {
  id: string;
  name?: string;
  // add other product properties as needed
}

@Injectable({ providedIn: 'root' })
export class FavoriteService {
  private favorites = signal<Product[]>([]);

  getFavorites() {
    return this.favorites.asReadonly();
  }

  add(product: Product) {
    if (!this.favorites().some((p: { id: string; }) => p.id === product.id)) {
      this.favorites.update((items: any) => [...items, product]);
    }
  }
}
