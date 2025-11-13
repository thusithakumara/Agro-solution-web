import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';
import { UtilityService } from '../../../service/UtilityService';
import {  NgbModal } from '@ng-bootstrap/ng-bootstrap';


interface IorderDetails{
  total:number;
  numberOfHours:number;
  advanceAmount:number;
  dateDescription:string;
  dueAmount:number;
}


@Component({
  selector: 'app-rented-tool-list',
  standalone: false,
  templateUrl: './rented-tool-list.component.html',
  styleUrl: './rented-tool-list.component.scss'
})
export class RentedToolListComponent implements OnInit{

  searchText = "";
  isSearch : boolean = false;
  masterDataArray:any = [];
  toolListArray:any = [];
  from = 0;
  limit = 10;
  status = "ACTIVE";
  curruntPage = 1;
  allPages = 0;
  private modalService = inject(NgbModal);
  selectedItem:any = null; 
  modelRef:any = null;

  finalTotalAmount = signal(0);
  cashAmount = signal(0);
  balanceAmount = computed(() => this.cashAmount() - this.finalTotalAmount());
  

  orderDetails: IorderDetails= {
    total: 0,
    numberOfHours: 0,
    dateDescription: '',
    advanceAmount: 0,
    dueAmount:0
  }

   constructor(private alertService: AlertService , private apiService: ApiService, private dataShareService: DataShareService ,private utilityService: UtilityService ){
    
    }

  ngOnInit(): void {
   this.GetAllRentDetails(true);
  }

    searchTool(){
        if(this.searchText.trim() !== "" ){
          this.isSearch = true;
          this.alertService.showWaitMessage("Loading...");
          let endPointPrefix = `api/rentdetails/search/${this.searchText}`;
          this.apiService.getRecord(endPointPrefix ).subscribe({
          next: (response) => {
          this.masterDataArray = response.Result;
          this.allPages = Math.ceil( response.RecordCount / this.limit);
          this.alertService.closeWaitMessage();
        },
        error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage("Please try again");
            console.error('Error GetAllRentDetails:', err);
        }
      });
        }
    }


  GetAllRentDetails(showLoading:boolean){
    if(showLoading){
      this.alertService.showWaitMessage("Loading...");
    }
     this.isSearch = false;
      let endPointPrefix = `api/rentdetails/all/${this.from}/${this.limit}/${this.status}`;
        this.apiService.getRecord(endPointPrefix ).subscribe({
        next: (response) => {
         this.masterDataArray = response.Result;
         this.allPages = Math.ceil( response.RecordCount / this.limit);
          if(showLoading){
            this.alertService.closeWaitMessage();
          }
        },
        error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage("Please try again");
            console.error('Error GetAllRentDetails:', err);
        }
      });
  }
  

  gotoPage(isNextPage:boolean){
    if(isNextPage){
      this.from = this.from + this.limit;
      this.GetAllRentDetails(true);
      this.curruntPage++;
    } else{
      this.from = this.from - this.limit;
      this.GetAllRentDetails(true);
      this.curruntPage--;
    }
  }

  onChangeStatusOrRecordLimit(){
    this.searchText = "";
    this.curruntPage = 1;
    this.from = 0;
    this.GetAllRentDetails(true);
  }


  openCustomerDetailsModel(model:any , item:any){
    this.modalService.open(model, { ariaLabelledBy: 'modal-basic-title' }).result.then();
    this.selectedItem = item;
  }


 openViewMoreModel(model:any , item:any){
  
     this.selectedItem = item;
     let endPointPrefix = `api/rentdetails/tools/${item.rentDetailsId}`;
        this.apiService.getRecord(endPointPrefix ).subscribe({
        next: (response) => {
         this.modalService.open(model, { ariaLabelledBy: 'modal-basic-title' }).result.then();
         this.toolListArray = response;
         this.alertService.closeWaitMessage();
        },
        error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage("Please try again");
            console.error('Error GetAllRentDetails:', err);
        }
      });
 }

 openVPaymentModel(model:any , item:any){

  // this.modelRef = this.modalService.open(model, { ariaLabelledBy: 'modal-basic-title' }).result.then();
   this.modelRef = this.modalService.open(model);
   this.selectedItem = item;
   this.cashAmount.set(0);
   /**
    * get rented date
    * get total per date to total. this total for all items 
    * get advance amount 
    */
   let dte = item.date_; 
   let total = item.total;
   let advance = item.advance_amount;
  /*
    get number of hours and calculate total per hour then calculate final total 
  */
   let totalHours = this.utilityService.getTotalHours(dte); 
   let totalPerHour =(total / 24 );
   let finalTotal = totalPerHour * totalHours;
 
  this.finalTotalAmount.set(finalTotal);
   this.orderDetails.advanceAmount = advance;
   this.orderDetails.dateDescription = this.utilityService.getSriLankaDateDiffString(dte);
   this.orderDetails.numberOfHours = totalHours;
   this.orderDetails.total = finalTotal;
   this.orderDetails.dueAmount = finalTotal - advance;
 }


 validateCashForm(){

  if(this.cashAmount() < this.finalTotalAmount()){
    this.alertService.ShowErrorMessage("Invalid Cash Amount");
    return;
  } 

  let diductedAmount = this.orderDetails.total - this.finalTotalAmount();
  if(diductedAmount > 101 ) {
     this.alertService.ShowErrorMessage("Invalid Total Amount");
     return;
  }
  this.CompleteOrder();
 }


 CompleteOrder(){
  this.selectedItem.total = this.finalTotalAmount();
  this.selectedItem.userOnReturn = this.utilityService.getLoginUserId();
  this.selectedItem.returnOn = this.utilityService.getSriLankaDateTime();
  this.selectedItem.paymentStatus = "PAID";
  this.selectedItem.status = "COMPLETED";

  
      this.alertService.showWaitMessage("Loading...");
      this.isSearch = false;
      let endPointPrefix = `api/rentdetails/update`;
        this.apiService.createRecord(endPointPrefix, this.selectedItem ).subscribe({
        next: (response) => {
          this.GetAllRentDetails(false);
          this.modelRef.close();
          this.alertService.closeWaitMessage();
          this.alertService.ShowSuccessMessage("Order completed Successfully !");
        },
        error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage("Please try again");
            console.error('Error CompleteOrder:', err);
        }
      });


 }

}
