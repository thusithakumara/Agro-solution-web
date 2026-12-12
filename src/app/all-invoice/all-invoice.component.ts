import { Component, inject,computed, OnInit, Signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { DataShareService } from '../../service/data-share.service';
import { UtilityService } from '../../service/UtilityService';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { catchError, EMPTY } from 'rxjs';

@Component({
  selector: 'app-all-invoice',
  standalone: false,
  templateUrl: './all-invoice.component.html',
  styleUrl: './all-invoice.component.scss'
})
export class AllInvoiceComponent implements OnInit {

    startOn:any = "2025-10-15";
    endOn:any = "2025-12-30";
    filterType = "all";
    userid = 0;
    invoiceMasterArray:any = [];
    invoiceNumber = "";
   paidInvoices =0;
   cancelledInvoices = 0;
   paidInvoiceTotal = 0;
   cancelledInvoiceTotal = 0;
   discountAmount = 0;
   invoiceDetailsArray:any = []
 private modalService = inject(NgbModal);
  closeResult: any;
  returnItems: any[] = [];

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



   async cancelConfirmation(item:any){

    let reason = await this.alertService.GetConfirmAlertWithReason("Enter Cancelling Reason");
    if(reason !== null){
        let id = item.invoiceId;
       let isConfirm = await this.alertService.ShowTypingConfirmAlert();
       if(isConfirm){
        console.log(item);
        //item.status_ ="CANCELLED"
        this.cancelInvoice(reason ,id);
       } else{
        this.alertService.ShowErrorMessage("Incorrect Answer");
       }
    }


 
  
      // let Swal:any =  this.alertService.getSwal();
      // const { value: text } = await Swal.fire({
      // input: "textarea",
      // inputLabel: "Type calcelling reason",
      // inputPlaceholder: "Type your message here...",
      // inputAttributes: {
      //   "aria-label": "Type your message here"
      // },
      //  showCancelButton: true
      // });
      // if (text) {
       
      // }
    }



    cancelInvoice( reason:string, id:number){

      let endPoint = "api/invoice/cancel/" + id + "/" + reason;
      console.log(endPoint)
        this.alertService.showWaitMessage("Please wait...");
    this.apiService.getRecord(endPoint).subscribe({
      next: (response) => {
        this.alertService.closeWaitMessage();
        this.alertService.ShowSuccessMessage("Invoice cancelled successfully");
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error searchInvoice:', err);
      }
    });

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
        console.log(response)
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
   this.discountAmount = 0;
    console.log(this.invoiceMasterArray)
    for (let i = 0; i < this.invoiceMasterArray.length; i++) {
      
      let item = this.invoiceMasterArray[i];
        if(item.status_ === "PAID" ){
          this.paidInvoices++;
          this.paidInvoiceTotal = this.paidInvoiceTotal + item.total;
          this.discountAmount = this.discountAmount + item.discount;
        }
         if(item.status_ === "CANCELLED" ){
          this.cancelledInvoices++;
          this.cancelledInvoiceTotal = this.cancelledInvoiceTotal + item.discountedTotal; 
        }
      
    }

  }



 async showStatusReason(item:any){
    let text = item.statusRason;
    let data = await this.alertService.ShowAlertWithTextArea(item.statusRason, "Status Reason");
   
  }

  openMoreDetails(item:any,model_:any){
   
    let endPoint = "api/sales/invoice/" + item.invoiceId;
     this.alertService.showWaitMessage("Please wait...");
     this.invoiceDetailsArray = [];
    this.apiService.getRecord(endPoint).subscribe({
      next: (response) => {
       this.invoiceDetailsArray = response;
       this.modalService.open(model_, { ariaLabelledBy: 'modal-basic-title' }).result.then();
       this.alertService.closeWaitMessage();
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error searchInvoice:', err);
      }
    });
  }



  open(content: any) {
		this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
	}
  getDismissReason(reason: any) {
    throw new Error('Method not implemented.');
  }


  openReturnModal(content:any, invoiceNumber:string){
    this.returnItems = [];
    this.searchOldInvoice(invoiceNumber);
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
  }



searchOldInvoice(invoiceNo: string) {
  
  const url = `api/invoice/details/${encodeURIComponent(invoiceNo)}`;
 this.alertService.showWaitMessage('Searching for invoice...');
  this.apiService.getRecord(url)
    .pipe(
      catchError(error => {
        debugger;
        if(error.status === 404) {
          this.alertService.ShowErrorMessage('Invoice not found.');
        } else{
            this.alertService.ShowErrorMessage('An error occurred while searching for the invoice.');
        }
        
        console.error('Search API error:', error);
       
        return EMPTY;
      })
    )
    .subscribe(result => {
      this.processInvoiceReturn(result);
     this.alertService.closeWaitMessage();
    });

}


processInvoiceReturn(data: any) {

  let Items = [];

  for (let index = 0; index < data.salesItems.length; index++) {
    
    let item = data.salesItems[index];
    let productCount = item.quantity;
    productCount= productCount * 1;

   

    let returnItem = {
      productId: item.product_id,
      productName: item.product_name,
      productCode: item.product_name,
      saleId: item.sale_id,
      price: item.productPrice,
      quantity: item.quantity,
      status: item.status_,
      className: "bg-unselected",
      isSelected: false
    };

      Items.push(returnItem);
    
  }
  this.returnItems = Items;

}



toggleSelection(item: any) {
  if(item.isSelected){
    
    item.isSelected = false;
    item.className = "bg-unselected";
  } else{
    item.isSelected = true;
    item.className = "bg-selected";
  }
}

}


