import { Component, computed, OnInit, signal, Signal } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';
import { ProductStore } from '../../../Store/ProductStore';
import { SavedProductStore } from '../../../Store/SavedProductStore';
import { BillingStore } from '../../../Store/BillingStore ';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {

 from = signal<number>(0);
 limit = signal<number>(20);
 to = computed(() => this.from() + this.limit());
 productMasterArray:any = [];



  ngOnInit(): void {
   this.loadAllProduct();
  }


  constructor(private apiService: ApiService ,
    public cartStore: ProductStore, private dataShareService:DataShareService,
     public billingStore : BillingStore,
     private alertService:AlertService ){

  }


  
  loadAllProduct(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("product/all/" + this.from() + "/" + this.limit() + "/ACTIVE").subscribe({
      next: (response) => {
       this.productMasterArray = response;
       this.alertService.closeWaitMessage();
       console.log(response)
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }


  addToCart(item:any){
    //qty: 1,
    //     total: 350,
    const copiedItem = { ...item };
    copiedItem["qty"] = 1;
    copiedItem["total"] = copiedItem.selling_price * 1;
    this.cartStore.addOne(copiedItem);
     this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
  }
}
