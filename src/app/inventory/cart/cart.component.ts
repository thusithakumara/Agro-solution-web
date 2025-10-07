import { Component, OnInit, signal, computed } from '@angular/core';
import { ProductModel } from '../../../models/ProductModel';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  //  Signal for the cart array
  itemMasterArray = signal<ProductModel[]>([]);

  //  Computed total for the entire cart
  grandTotal = computed(() =>
    this.itemMasterArray().reduce((sum, item) => sum + (item.selling_price * item.qty), 0)
  );

  ngOnInit(): void {
    const products: ProductModel[] = [
      {
        id: 1,
        name: 'Organic Fertilizer',
        description: 'Eco-friendly organic fertilizer for crops',
        status_: 'Available',
        stock_price: 250,
        selling_price: 350,
        product_code: 'PRD001',
        org_code: 'ORG1001',
        mfd_date: '2025-01-15',
        exp_date: '2026-01-15',
        unit_description: '1 kg pack',
        is_loose_product: 1,
        category_category_id: 'CAT001',
        purches_purches_id: 'PUR001',
        purches_purches_Name: 'GreenFarm Supplies',
        bg_color: '#d4f8d4',
        qty: 1,
        total: 0, // we won't manually use this anymore
        stockCount: 5
      },
      {
        id: 2,
        name: 'Paddy Seeds',
        description: 'High-yield paddy seed variety',
        status_: 'Available',
        stock_price: 100,
        selling_price: 150,
        product_code: 'PRD002',
        org_code: 'ORG1002',
        mfd_date: '2025-03-10',
        exp_date: '2026-03-10',
        unit_description: '500 g pack',
        is_loose_product: 1,
        category_category_id: 'CAT002',
        purches_purches_id: 'PUR002',
        purches_purches_Name: 'Agro World',
        bg_color: '#fffacd',
        qty: 2,
        total: 0,
        stockCount: 10
      },
       {
        id: 2,
        name: 'Paddy Seeds',
        description: 'High-yield paddy seed variety',
        status_: 'Available',
        stock_price: 100,
        selling_price: 150,
        product_code: 'PRD002',
        org_code: 'ORG1002',
        mfd_date: '2025-03-10',
        exp_date: '2026-03-10',
        unit_description: '500 g pack',
        is_loose_product: 1,
        category_category_id: 'CAT002',
        purches_purches_id: 'PUR002',
        purches_purches_Name: 'Agro World',
        bg_color: '#fffacd',
        qty: 2,
        total: 0,
        stockCount: 10
      },
       {
        id: 2,
        name: 'Paddy Seeds',
        description: 'High-yield paddy seed variety',
        status_: 'Available',
        stock_price: 100,
        selling_price: 150,
        product_code: 'PRD002',
        org_code: 'ORG1002',
        mfd_date: '2025-03-10',
        exp_date: '2026-03-10',
        unit_description: '500 g pack',
        is_loose_product: 1,
        category_category_id: 'CAT002',
        purches_purches_id: 'PUR002',
        purches_purches_Name: 'Agro World',
        bg_color: '#fffacd',
        qty: 2,
        total: 0,
        stockCount: 10
      }
    ];

    this.itemMasterArray.set(products);
  }

  // ✅ Computed individual total (on the fly)
  getItemTotal(item: ProductModel): number {
    return item.qty * item.selling_price;
  }

  increaseItem(index: number) {
    this.itemMasterArray.update(arr => {
      const item = arr[index];
      if (item.qty < item.stockCount) {
        item.qty++;
      }
      return [...arr];
    });
  }

  decreaseItem(index: number) {
    this.itemMasterArray.update(arr => {
      const item = arr[index];
      if (item.qty > 1) {
        item.qty--;
      }
      return [...arr];
    });
  }

  removeItems(index: number) {
    Swal.fire({
      title: "Remove item",
      text: "Do you want to remove this item?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
        this.itemMasterArray.update(arr => arr.filter((_, i) => i !== index));
      }
    });
  }

}
