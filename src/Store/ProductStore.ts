import { Injectable, computed } from '@angular/core';
import {
  signalStore,
  withState,
  withMethods,
  patchState,
  withComputed,
} from '@ngrx/signals';
import { ProductModel } from '../models/ProductModel';


interface ProductState {
  products: ProductModel[];
  selectedId: number | null;
}

const initialState: ProductState = {
  products: [],
  selectedId: null,
};

@Injectable({ providedIn: 'root' })
export class ProductStore extends signalStore(
  { providedIn: 'root' },

  // Define state
  withState(initialState),

  // Define methods (CRUD)
  withMethods((store) => ({
    // Get all products
    getAll(): ProductModel[] {
      return store.products();
    },

    // Add one product
    addOne(product: ProductModel) {
      patchState(store, (state) => ({
        products: [...state.products, product],
      }));
    },

    // Remove one product by ID
    removeOne(id: number) {
      patchState(store, (state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    },

    // Remove all products
    removeAll() {
      patchState(store, { products: [] });
    },

    // Update a product by ID
    update(updatedProduct: ProductModel) {
      patchState(store, (state) => ({
        products: state.products.map((p) =>
          p.id === updatedProduct.id ? updatedProduct : p
        ),
      }));
    },

 GetItemCount() {
    let count = 0;
  this.getAll().forEach((p) => {
    count = count + p.qty;
  });
  return count;
},
 GetItemTotalAmount() {
    let count = 0;
  this.getAll().forEach((p) => {
    count = count + p.total;
  });
  return count;
},

   addAll(products: ProductModel[]) {
    patchState(store, (state) => ({
      products: [...state.products, ...products],
    }));
  },

    // Select a product by ID
    getItem(id: number): ProductModel | undefined {
    return store.products().find((p) => p.id === id);
  },
   getItemByCode(code: string): ProductModel | undefined {
    return store.products().find((p) => p.product_code === code );
  },

  })),

  // Computed properties
  withComputed((store) => ({
    selectedProduct: computed(() =>
      store.products().find((p) => p.id === store.selectedId())
    ),
    totalProducts: computed(() => store.products().length),
  }))
) {}
