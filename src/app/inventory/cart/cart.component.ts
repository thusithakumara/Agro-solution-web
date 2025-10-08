import { Component, OnInit, signal, computed } from '@angular/core';
import { ProductModel } from '../../../models/ProductModel';
import Swal from 'sweetalert2';
import { ProductStore } from '../../../Store/ProductStore';
import { DataShareService } from '../../../service/data-share.service';
import { SavedproductModel, SavedProductStore } from '../../../Store/SavedProductStore';
import { AlertService } from '../../../service/alert.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

 
  constructor(public store: ProductStore, private dataShareService:DataShareService,
     public savedcartStore:SavedProductStore,
      private alertService :AlertService) {}



  ngOnInit(): void {

    this.dataShareService.currentData.subscribe(result =>{
      if(result.key == "SAVE_CART" && result != null){
        this.saveProduct(result.orderName);
      }
    });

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
        total: 350, // we won't manually use this anymore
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
        qty: 1,
        total: 150,
        stockCount: 10
      },
       {
        id: 3,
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
        qty: 1,
        total: 150,
        stockCount: 10
      },
       {
        id: 4,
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
        qty: 1,
        total: 150,
        stockCount: 10
      }
    ];

    this.store.addAll(products);
  }

 
  increaseItem(item: any) {
    if(item.qty < item.stockCount){
      item.qty++;
      item.total = item.selling_price * item.qty;
      this.store.update(item);
    }
  }

  decreaseItem(item: any) {
     if(item.qty > 1 ){
      item.qty--;
      item.total = item.selling_price * item.qty;
      this.store.update(item);
    }
  }

  removeItems(item: any) {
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
       this.store.removeOne(item.id);
      }
    });
  }


  saveProduct(name:string){

    let id = this.savedcartStore.getAll().length;
    id ++;
    let justForSave :SavedproductModel ={
      productList: this.store.getAll(),
      id: id,
      key: name,
      savedOn: new Date()
    }
    this.savedcartStore.addOne(justForSave);
    this.alertService.ShowSuccessMessage("Order saved successfylly!");
  }

}
