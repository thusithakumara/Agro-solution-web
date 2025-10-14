import { Component, OnInit } from '@angular/core';
import { inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { BillingStore } from '../../../Store/BillingStore ';
import { Router } from '@angular/router';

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

  constructor(private alertService: AlertService , private apiService: ApiService , public billingStore : BillingStore, private router:Router ){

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
    this.router.navigate(["invoice"])
  }

}
