import { Injectable, computed } from '@angular/core';
import {
  signalStore,
  withState,
  withMethods,
  patchState,
  withComputed,
} from '@ngrx/signals';
import { ProductModel } from '../models/ProductModel';

export interface SavedproductModel {
  productList: any;
  id: number;
  key: string;
  savedOn: Date;
}

interface SavedProductState {
  Savedproducts: SavedproductModel[];
  selectedId: number | null;
}

const initialState: SavedProductState = {
  Savedproducts: [],
  selectedId: null,
};

@Injectable({ providedIn: 'root' })
export class SavedProductStore extends signalStore(
  { providedIn: 'root' },

  // Define state
  withState(initialState),

  // Define methods (CRUD)
  withMethods((store) => ({
    // Get all products
    getAll(): SavedproductModel[] {
      return store.Savedproducts();
    },

    // Add multiple products at once
    addAll(products: SavedproductModel[]) {
      patchState(store, (state) => ({
        Savedproducts: [...state.Savedproducts, ...products],
      }));
    },

    // Optional: Add single product
    addOne(product: SavedproductModel) {
      patchState(store, (state) => ({
        Savedproducts: [...state.Savedproducts, product],
      }));
    },

    // Remove single product by ID
    removeOne(id: number) {
      patchState(store, (state) => ({
        Savedproducts: state.Savedproducts.filter((p) => p.id !== id),
      }));
    },

    // Remove all products
    removeAll() {
      patchState(store, { Savedproducts: [] });
    },

    // Update product by ID
    update(updated: SavedproductModel) {
      patchState(store, (state) => ({
        Savedproducts: state.Savedproducts.map((p) =>
          p.id === updated.id ? updated : p
        ),
      }));
    },
  }))
) {}
