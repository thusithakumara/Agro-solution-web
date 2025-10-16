import { Component, OnInit } from '@angular/core';
import { inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { BillingStore } from '../../../Store/BillingStore ';
import { Router } from '@angular/router';
import { ProductStore } from '../../../Store/ProductStore';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-utility',
  standalone: false,
  templateUrl: './utility.component.html',
  styleUrl: './utility.component.scss'
})
export class UtilityComponent implements OnInit {
  
  private modalService = inject(NgbModal);
  discountCode = "";
  discountArray:any =[];
  customerArray:any =[];
  customerSearchValue = "";
  customerSearchType = "search";
  cashAmount = "";
  productCode = "";

  constructor(private alertService: AlertService , private apiService: ApiService ,public cartStore: ProductStore, 
   
     public billingStore : BillingStore, private router:Router ){

  }

  ngOnInit(): void {
   
  }


 

  openDiscountModel(content: TemplateRef<any>) {
    this.discountArray = [];
	  this.modalService.open(content, { size: 'lg' });
	}


  
  openLgModel(content: TemplateRef<any>) {
	  this.modalService.open(content, { size: 'lg' });
	}

    openModel(content: TemplateRef<any>) {
	  this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
	}

  onDiscountSearch() {
   this.searchDiscount();
  }

  onRemoveDiscount(){
    this.billingStore.setDiscount(0,0);
  }

  searchDiscount(){ 

    if(this.discountCode.trim() == "" ){
      this.alertService.ShowErrorMessage("Enter Discount Code");
      return;
    }

    this.apiService.getRecord("discount/discount/" + this.discountCode + "/ACTIVE" ).subscribe({
      next: (response) => {
      if(response == null){
        this.discountArray = [];
        this.alertService.ShowErrorMessage("Not Found");
      } else {
        this.discountArray = [];
        this.discountArray.push(response);
      }
       
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error search discount:', err);
      }
    });
  }


  onSelectDiscount(item:any){
    let  	discountId = item.discount_id;
    let  	discountAmount = item.discount_amount;
    this.billingStore.setDiscount(discountId,discountAmount);
  }


  onSelectDiscountAndNext(item:any, customerModel:TemplateRef<any>){
    let  	discountId = item.discount_id;
    let  	discountAmount = item.discount_amount;
    this.billingStore.setDiscount(discountId,discountAmount);
    this.modalService.open(customerModel, { size: 'lg' });
  }



  searchCustomer(){
     if(this.customerSearchValue.trim() == "" ){
        this.alertService.ShowErrorMessage("Enter some value");
      return;
    }

      let endPointPrefix = "customer/" + this.customerSearchType+ "/" + this.customerSearchValue;
     

      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
        console.log(response)
      if(response == null){
        this.customerArray = [];
        this.alertService.ShowErrorMessage("Not Found");
      } else {
        
        if (Array.isArray(response)) {
          this.customerArray = response;
        } else {
         this.customerArray=[];
         this.customerArray.push(response);
        }
          console.log('Response is not an array');
      }
       
      },
      error: (err) => {
        if(err.status == 404){
          this.customerArray =[];
            this.alertService.ShowInfoMessage( "Not Found","Customer not found");
        } else{

          this.alertService.ShowErrorMessage("Please try again");
        }
        console.error('Error search customer:', err);
      }
    });

  }


  onSelectCustomer(item:any){
    let customerId = item.customer_id;
    let customerName = item.name;
    this.billingStore.setCustomer(customerId,customerName);
  }

  onSelectCustomerAndNext(item:any, cashModel:TemplateRef<any>){
     let customerId = item.customer_id;
    let customerName = item.name;
     this.billingStore.setCustomer(customerId,customerName);
     this.modalService.open(cashModel, { ariaLabelledBy: 'modal-basic-title' }).result.then();
  }

  onTypeCash(event: any){
     const charCode =  event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    } 
  }

  onTypeCashAmount(){
    let cash = Number(this.cashAmount);
    this.billingStore.setCash(cash);
  }

  openInvoice(){
    this.router.navigate(["invoice",0]);
  }

  addProduct(){
    
    if(this.productCode.trim() != "" ){

          let founded:any = this.cartStore.getItemByCode(this.productCode);
          if(founded !== undefined ){
            founded.qty++;
            founded.total = founded.selling_price * founded.qty;
            this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
          } else{
            this.loadSearchingProduct();
          }


    }
  }


    loadSearchingProduct(){
     this.alertService.showWaitMessage("Please wait...");
      this.apiService.getRecord("product/product/" + this.productCode + "/ACTIVE/").subscribe({
      next: (response) => {
      console.log(response)
        if(response != null){

        if(response.stockCount > 1 ){
        let item = response
         const copiedItem = { ...item };
          copiedItem["qty"] = 1;
          copiedItem["total"] = copiedItem.selling_price * 1;
          this.cartStore.addOne(copiedItem);
          this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
           this.alertService.closeWaitMessage();
         
        } else{
          this.alertService.ShowInfoMessage("Out of Stock" , "This product out of stock")
        }
      } else{
        this.alertService.ShowInfoMessage("Not available" , "This product not avilable");
      }
      this.productCode = "";
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadSearchingProduct:', err);
      }
    });
  }


  onResetAll(){
    
     Swal.fire({
      title: "Clear All",
      text: "Do you want to Clear All?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
       this.cartStore.removeAll();
       this.billingStore.setTotal(this.cartStore.GetItemTotalAmount());
       this.billingStore.reset();
      }
    });
  
  }



  onNumberPress(input:number){
    let amount = this.billingStore.getCash() ?? 0;
    let amountStr = amount + "";
   
    if(input === -1 ){
       let result =  amountStr.slice(0, -1); 
        this.billingStore.setCash(Number(result));
    }else if(input === 10){
       let result = amountStr + "00"; 
        this.billingStore.setCash(Number(result))
    } else {
       let result =  amountStr  + input + ""; 
        this.billingStore.setCash(Number(result))
    }
  }



  validatePayment(){
      if(this.cartStore.getAll().length == 0){
         this.alertService.ShowErrorMessage("Please select product");
         return;
      }

    if(this.billingStore.getCustomerId() == null){
      this.alertService.ShowErrorMessage("Please select customer");
    } else if (this.billingStore.getCash() === null){
       this.alertService.ShowErrorMessage("Please enter cash amount");
    } else if(this.billingStore.getCash()  < this.billingStore.getNetTotal()){
      this.alertService.ShowErrorMessage("Cash amount not sufficient");
    } else {
       this.router.navigate(["invoice",1]);
    }
  }





}
