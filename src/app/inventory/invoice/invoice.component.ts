import { Component, OnDestroy, OnInit } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { DataShareService } from '../../../service/data-share.service';
import { BillingStore } from '../../../Store/BillingStore ';
import { ProductStore } from '../../../Store/ProductStore';
import { SavedProductStore } from '../../../Store/SavedProductStore';
import { SaleModel,InvoiceModel,InvoiceRequestModel } from '../../../models/SaleModel';
import { UtilityService } from '../../../service/UtilityService';
import { ApiService } from '../../../service/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-invoice',
  standalone: false,
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.scss'
})
export class InvoiceComponent implements OnInit,OnDestroy{


   constructor(public store: ProductStore, private dataShareService:DataShareService,
    private router:Router,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private utilityService :UtilityService,
     public billingStore : BillingStore,
     public savedcartStore:SavedProductStore,
     private alertService :AlertService) {}

  ngOnDestroy(): void {
    if(this.isSaved){
      this.store.removeAll();
       this.billingStore.reset();
    }
  }


  ngOnInit(): void {
   this.route.paramMap.subscribe(params => {
      this.invoiceStatus = Number(params.get('id'));
    });
    this.setInvoiceNumber();
  }

   invoiceStatus:any = "";
   today = new Date();
  invoiceNo = "";
  isSaved = false;
  
  setInvoiceNumber(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("common/invoice/count").subscribe({
      next: (response) => {
      this.alertService.closeWaitMessage();
        
      let id = response * 1;
        id++;
      if(id < 10){
        this.invoiceNo = "INV-000" + id;
      } else if (id < 100){
        this.invoiceNo = "INV-00" + id;
      } else{
        this.invoiceNo = "INV-" + id;
      }
    
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in setInvoiceNumber:', err);
      }
    });
  }
  

  validateInvoice(){
     if(this.store.getAll().length == 0){
         this.alertService.ShowErrorMessage("Cart is empty");
         return false;
      }

    if(this.billingStore.getCustomerId() == null){
      this.alertService.ShowErrorMessage("Customer not selected");
      return false;
    } else if (this.billingStore.getCash() === null){
       this.alertService.ShowErrorMessage("Cash amount not entered");
       return false;
    } else if(this.billingStore.getCash()  < this.billingStore.getNetTotal()){
      this.alertService.ShowErrorMessage("Cash amount not sufficient");
      return false;
    } else {

      return true;
    }
  }

  
   onSubmit(){

      let valResult = this.validateInvoice();
      if(valResult === false){
        return;
      }


      let userId_ = localStorage.getItem("USER_DATA_ID");
      let userid = Number(userId_);
      let invoiceModel: InvoiceModel ={
        invoice_id: 0,
        invoice_number: this.invoiceNo,
        date_: this.utilityService.getSriLankaDateTime() + "",
        total: this.billingStore.getTotal(),
        discount: this.billingStore.getDiscountAmount(),
        discounted_total: this.billingStore.getNetTotal(),
        status_: 'PAID',
        customer_profit: this.billingStore.getProfit(),
        user_user_id: userid,
        customer_customer_id: this.billingStore.getCustomerId(),
        discount_id: this.billingStore.getDiscountId(),
        status_rason: ''
      }

      
    let DataForSave :InvoiceRequestModel = {
      sales: [],
      invoice: invoiceModel
    }

     let items = this.store.getAll();

     for (let i = 0; i < items.length; i++) {
      
        let item = items[i];
        let SaleitemModel: SaleModel = {
          sale_id: 0,
          date_: this.utilityService.getSriLankaDateTime() + '',
          quantity: item.qty,
          status_: 'ACTIVE',
          user_user_id: userid,
          product_id: item.id,
          invoice_invoice_id: 0,
          total: item.total,
          inventoryId: item.inventoryId
        }

        DataForSave.sales.push(SaleitemModel);
      
     }

    this.saveOrder(DataForSave);
  }


 private saveOrder(data:any){

     this.alertService.showWaitMessage("Please wait...");
      this.apiService.createRecord("api/sales/create", data).subscribe({
      next: (response) => {
      this.alertService.closeWaitMessage();
      this.alertService.ShowSuccessMessage("Order submitted successfully!")
       this.isSaved = true;

      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in saveOrder:', err);
      }
    });
  }



goBack(){
      
      this.router.navigate(["/dashboard"]);
}
 
}
