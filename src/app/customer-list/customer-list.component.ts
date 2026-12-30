import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { BillingStore } from '../../Store/BillingStore ';
import { ProductStore } from '../../Store/ProductStore';
import {  inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-customer-list',
  standalone: false,
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.scss'
})
export class CustomerListComponent implements OnInit {

  customerMasterArray :any =[];
  customerSummaryArray :any =[];
  customerSearchValue = "";
  customerSearchType = "search";
  private from= 0;
  private limit = 20;
  isSearch=false;
  allCustomerCount = 0;
  curruntPage = 1;
  allPages = 0;
 private modalService = inject(NgbModal);

    constructor(private alertService: AlertService , private apiService: ApiService ,public cartStore: ProductStore, 
   
     public billingStore : BillingStore, private router:Router ){

  }
  ngOnInit(): void {
     this.getCustomerCount();
     this.getAllCustomer();
  }


   searchCustomer(){
     if(this.customerSearchValue.trim() == "" ){
        this.alertService.ShowErrorMessage("Enter some value");
      return;
    }

      let endPointPrefix = "customer/" + this.customerSearchType+ "/" + this.customerSearchValue;
      this.isSearch = true;

      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
        console.log(response)
      if(response == null){
        this.customerMasterArray = [];
        this.alertService.ShowErrorMessage("Not Found");
      } else {
        
        if (Array.isArray(response)) {
          this.customerMasterArray = response;
        } else {
         this.customerMasterArray=[];
         this.customerMasterArray.push(response);
        }
          console.log('Response is not an array');
      }
       
      },
      error: (err) => {
        if(err.status == 404){
          this.customerMasterArray =[];
            this.alertService.ShowInfoMessage( "Not Found","Customer not found");
        } else{

          this.alertService.ShowErrorMessage("Please try again");
        }
        console.error('Error search customer:', err);
      }
    });

  }

  resetSearchResult(){
    this.from = 0;
    this.isSearch = false;
    this.getAllCustomer();
  }

  getNextPage(){
    this.from = this.from + this.limit;
    this.curruntPage++;
    this.getAllCustomer();
  }

  getBackPage(){
      this.from = this.from - this.limit;
      this.curruntPage--;
    this.getAllCustomer();
  }


 getCustomerCount(){
     let endPointPrefix = "customer/count";
     

      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
       
      if(response !== null){
        this.allCustomerCount = response;
      this.allPages = Math.ceil(this.allCustomerCount / this.limit);
        
      } 
       
      },
      error: (err) => {
        this.alertService.ShowErrorMessage("Please try again");
        console.error('Error search customer:', err);
      }
    });
  }




  getAllCustomer(){
     let endPointPrefix = "customer/all/" + this.from + "/" + this.limit;
     this.isSearch = false;
      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
       
      if(response !== null){
        this.customerMasterArray = response;
      
      } 
       
      },
      error: (err) => {
        if(err.status == 404){
          this.customerMasterArray =[];
            this.alertService.ShowInfoMessage( "Not Found","Customer not found");
        } else{

          this.alertService.ShowErrorMessage("Please try again");
        }
        console.error('Error search customer:', err);
      }
    });
  }


  openSummaryModel(content: TemplateRef<any>) {
    this.getAllCustomerSummary();
		this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(	);
	}


  getAllCustomerSummary(){
     let endPointPrefix = "customer/count/summary/";
      this.apiService.getRecord(endPointPrefix ).subscribe({
      next: (response) => {
       
      if(response !== null){
        this.customerSummaryArray = response;
      } 
       
      },
      error: (err) => {
      
          this.alertService.ShowErrorMessage("Please try again");
        
        console.error('Error summary:', err);
      }
    });
  }
}
