import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { DataShareService } from '../../service/data-share.service';
import { UtilityService } from '../../service/UtilityService';

@Component({
  selector: 'app-all-invoice',
  standalone: false,
  templateUrl: './all-invoice.component.html',
  styleUrl: './all-invoice.component.scss'
})
export class AllInvoiceComponent implements OnInit {

    startOn:any = "";
    endOn:any = "";
    filterType = "all";
    userid = 0;
    invoiceMasterArray:any = [];
    invoiceNumber = "";
    paidInvoices = 0;
    cancelledInvoices = 0;
    paidInvoiceTotal = 0;
    cancelledInvoiceTotal = 0;

   constructor( private dataShareService:DataShareService,
    private router:Router,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private utilityService :UtilityService,
     private alertService :AlertService) {}


  ngOnInit(): void {
     let userId_ = localStorage.getItem("USER_DATA_ID");
      this.userid = Number(userId_);

  }



    searchInvoice(){
      
      if(this.startOn == ""){
        this.alertService.ShowErrorMessage("Select Start Date");
        return;
      }
        if(this.endOn == ""){
        this.alertService.ShowErrorMessage("Select End Date");
        return;
      }
      
      let endPoint = "api/invoice/all/date/" + this.utilityService.toISOStringFromDateString(this.startOn) + "/" + this.utilityService.toISOStringFromDateString( this.endOn) + "/" + this.userid;
      if(this.filterType == "all"){
        endPoint = "api/invoice/all/date/" + this.startOn + "/" + this.endOn + "/" + 0;
      }

     this.alertService.showWaitMessage("Please wait...");
    this.apiService.getRecord(endPoint).subscribe({
      next: (response) => {
       this.invoiceMasterArray = response;
        this.alertService.closeWaitMessage();
        this.SetCashDetails();
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error searchInvoice:', err);
      }
    });
  }


  SearchInvoiceByNumber(){
    if(this.invoiceNumber.trim() == ""){
        this.alertService.ShowErrorMessage("Enter Invoice Number");
        return;
      }

      
        let endPoint = "api/invoice/invoice/" + this.invoiceNumber;
      

     this.alertService.showWaitMessage("Please wait...");
    this.apiService.getRecord(endPoint).subscribe({
      next: (response) => {
       this.invoiceMasterArray = response;
        this.alertService.closeWaitMessage();
        this.SetCashDetails();
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error searchInvoice:', err);
      }
    });
  }



  private SetCashDetails(){
    if(this.invoiceMasterArray == null ){
      return;
    }

    this.cancelledInvoiceTotal =0;
    this.cancelledInvoices = 0;
    this.paidInvoiceTotal = 0;
    this.paidInvoices = 0;

    for (let i = 0; i < this.invoiceMasterArray.length; i++) {
      
      let item = this.invoiceMasterArray[i];
        if(item.status_ === "PAID" ){
          this.paidInvoices++;
          this.paidInvoiceTotal = this.paidInvoiceTotal + item.total;
        
        }
         if(item.status_ === "CANCELLED" ){
          this.cancelledInvoices++;
          this.cancelledInvoiceTotal = this.cancelledInvoiceTotal + item.total; 
        }
      
    }

  }

}
