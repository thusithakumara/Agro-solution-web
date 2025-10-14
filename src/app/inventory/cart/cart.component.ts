import { Component, OnInit, signal, computed } from '@angular/core';
import { ProductModel } from '../../../models/ProductModel';
import Swal from 'sweetalert2';
import { ProductStore } from '../../../Store/ProductStore';
import { DataShareService } from '../../../service/data-share.service';
import { SavedproductModel, SavedProductStore } from '../../../Store/SavedProductStore';
import { AlertService } from '../../../service/alert.service';
import { BillingStore } from '../../../Store/BillingStore ';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

 
  constructor(public store: ProductStore, private dataShareService:DataShareService,
    public billingStore : BillingStore,
     public savedcartStore:SavedProductStore,
      private alertService :AlertService) {}



  ngOnInit(): void {

    this.dataShareService.currentData.subscribe(result =>{
      if(result.key == "SAVE_CART" && result != null){
        this.saveProduct(result.orderName);
      }
    });

    // const products: ProductModel[] = [
    //   {
    //     id: 1,
    //     name: 'Organic Fertilizer',
    //     description: 'Eco-friendly organic fertilizer for crops',
    //     status_: 'Available',
    //     stock_price: 250,
    //     selling_price: 350,
    //     product_code: 'PRD001',
    //     org_code: 'ORG1001',
    //     mfd_date: '2025-01-15',
    //     exp_date: '2026-01-15',
    //     unit_description: '1 kg pack',
    //     is_loose_product: 1,
    //     category_category_id: 'CAT001',
    //     purches_purches_id: 'PUR001',
    //     purches_purches_Name: 'GreenFarm Supplies',
    //     bg_color: '#d4f8d4',
    //     qty: 1,
    //     total: 350,
    //     stockCount: 5
    //   }]

    // this.store.addAll(products);
    // this.billingStore.setTotal(this.store.GetItemTotalAmount());
  }

 
  increaseItem(item: any) {
    if(item.qty < item.stockCount){
      item.qty++;
      item.total = item.selling_price * item.qty;
      this.store.update(item);
      this.billingStore.setTotal(this.store.GetItemTotalAmount());
    }
  }

  decreaseItem(item: any) {
     if(item.qty > 1 ){
      item.qty--;
      item.total = item.selling_price * item.qty;
      this.store.update(item);
      this.billingStore.setTotal(this.store.GetItemTotalAmount());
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
       this.billingStore.setTotal(this.store.GetItemTotalAmount());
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
