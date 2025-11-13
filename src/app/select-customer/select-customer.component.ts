import { Component, EventEmitter, inject, Output, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { DataShareService } from '../../service/data-share.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-select-customer',
  standalone: false,
  templateUrl: './select-customer.component.html',
  styleUrl: './select-customer.component.scss'
})
export class SelectCustomerComponent {

  customerArray:any =[];
   customerSearchType = "search";
   customerSearchValue = "";
   private dataShareSub:any = null;
  @ViewChild('customerModel') customerModal!: TemplateRef<any>;
  private modalService = inject(NgbModal);
  @Output() dataEvent = new EventEmitter<any>();
   
  constructor(private alertService: AlertService , private apiService: ApiService, private router:Router, private dataShareService:DataShareService ){
     this.dataShareSub =  this.dataShareService.currentData.subscribe(response =>{
      if(response != null){
        if(response.key === "OPEN_SELECT_CUSTOMER_MODEL"){
          this.modalService.open(this.customerModal, { centered: true });
        }
      }
    });
  }


  searchCustomer(){
     if(this.customerSearchValue.trim() == "" ){
        this.alertService.ShowErrorMessage("Enter some value");
      return;
    }

      let endPointPrefix = "customer/" + this.customerSearchType+ "/" + this.customerSearchValue;
     

      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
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
     this.dataEvent.emit(item);
  }
}
