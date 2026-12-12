import { Component, computed, OnInit, signal, Signal, TemplateRef ,inject, OnDestroy} from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';
import { ProductStore } from '../../../Store/ProductStore';
import { SavedProductStore } from '../../../Store/SavedProductStore';
import { BillingStore } from '../../../Store/BillingStore ';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProductModel } from '../../../models/ProductModel';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit, OnDestroy {

 from = signal<number>(0);
 limit = signal<number>(20);
 to = computed(() => this.from() + this.limit());
 productMasterArray:any = [];
 productArrayDublicate:any = [];
 searchkeyword= "";
 viewMoreItem:any = {};
  private modalService = inject(NgbModal);
 localSearchText = "";
 private dataSubscription!: Subscription;
  
  ngOnInit(): void {
   this.loadAllProduct();
    this.dataSubscription = this.dataShareService.currentData.subscribe(result =>{
     
   });
  }


  constructor(private apiService: ApiService ,
    public cartStore: ProductStore, private dataShareService:DataShareService,
     public billingStore : BillingStore,
     private alertService:AlertService ){

  }
  ngOnDestroy(): void {
   this.dataSubscription?.unsubscribe();
  }


  
  loadAllProduct(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("product/all/" + this.from() + "/" + this.limit() + "/ACTIVE").subscribe({
      next: (response) => {
       this.productMasterArray = response;
       this.productArrayDublicate = [...response];
       this.alertService.closeWaitMessage();
       console.log(response);
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }

  GetAllProduct(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("product/all/0/100000000/ACTIVE").subscribe({
      next: (response) => {
       this.productMasterArray = response;
       this.alertService.closeWaitMessage();
        this.productArrayDublicate = [...response];
       
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }




  addToCart(item:ProductModel){
    
    let founded = this.cartStore.getItem(item.id);
    if(founded == undefined ){
        const copiedItem = { ...item };
        copiedItem["qty"] = 1;
        copiedItem["total"] = copiedItem.selling_price * 1;
        this.cartStore.addOne(copiedItem);
        this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
    } else {
      founded.qty++;
      founded.total = founded.selling_price * founded.qty;
      this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
    }
  }

  searchProduct(){
    if(this.searchkeyword.trim() == "" ){
      this.alertService.ShowErrorMessage("Please Enter keywords");
     
    } else{

      this.loadSearchingProduct();
    }
  }


  loadSearchingProduct(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("product/search/0/50/ACTIVE/" + this.searchkeyword).subscribe({
      next: (response) => {
       this.productMasterArray = response;
       this.alertService.closeWaitMessage();
       this.productArrayDublicate = [...response];
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }



 onResetSearch(){
  this.searchkeyword = "";
  this.loadAllProduct();
 }

 onCheckSearch(evt:any){
    if(this.searchkeyword.trim() == ""){
      this.loadAllProduct();
    }
 }


 onOpenViewMore(item:any, content: TemplateRef<any>){
   this.viewMoreItem = item;
   this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
  
 }


 OnOpenCustomerRegistration(prefix:number){
  if(prefix == 1){
    let data = {key:"OPEN_NEW_CUSTOMER_MODEL"  }
    this.dataShareService.setData(data);
  } else{
      let data = {key:"OPEN_CUSTOMER_ADD_SAVE_MODEL"  }
    this.dataShareService.setData(data);
  }
 }
 
 onResetLocalSearch(){
  this.localSearchText = "";
  this.FilterProducts();
 }

 FilterProducts(){
      this.productMasterArray = this.productArrayDublicate.filter((c: { name: string; selling_price: number; org_code:string }) =>
      c.name.toLowerCase().includes(this.localSearchText) ||
      c.selling_price.toString().includes(this.localSearchText) ||
      c.org_code.toLowerCase().includes(this.localSearchText)
    );
 }




    

 

 
}


