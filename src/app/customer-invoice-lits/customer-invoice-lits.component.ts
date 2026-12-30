import { Component, inject, Input, input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertService } from '../../service/alert.service';
import { UtilityService } from '../../service/UtilityService';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'customer-invoice-lits',
  standalone: false,
  templateUrl: './customer-invoice-lits.component.html',
  styleUrl: './customer-invoice-lits.component.scss'
})
export class CustomerInvoiceLitsComponent {


  @Input() customerId: any = 0;
   private modalService = inject(NgbModal);
  purchaseHistoryData:any = null;

    constructor(private apiService: ApiService,
        private utilityService :UtilityService,
         private alertService :AlertService){
          
         }
   
  loadRecentInvoiceDetails(myModal:any){
      this.modalService.open(myModal, { centered: true ,size:"lg"});


     let endPoint = "api/invoice/history/" + this.customerId ;
      
    this.purchaseHistoryData = null;
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.getRecord(endPoint).subscribe({
      next: (response) => {
        console.log(response)
        this.purchaseHistoryData = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error searchInvoice:', err);
      }
    });


  }

}
