import { Component, OnInit, TemplateRef } from '@angular/core';
import {  inject, signal, WritableSignal } from '@angular/core';
import { ApiService } from '../../service/api.service';
import { AlertService } from '../../service/alert.service';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2'


@Component({
  selector: 'app-stock',
  standalone: false,
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.scss'
})
export class StockComponent implements OnInit {

    MasterRecordArray:any =[];
    allSupplierRecordsArray:any =[];
    from = 0;
    limit = 10; 
    private modalService = inject(NgbModal);
    selectedStockName= "";
    allProductsArray:any =[];
    isCreateForm :boolean = false;
    
      DtoModel: any = {
      PurchesId:1,
      Date : null,
      Total : '',
    	Status : '',
      SupplierSupplierId: '',
      description: '',
      Invoice:'',
    	Name :''
  };

    
    constructor(private apiService: ApiService , private alertService:AlertService){
    
    }


    ngOnInit(): void {
    this.getAllStock(true);
    this.getAllSupplerRecords();
    }

     openUpdateForm(content: TemplateRef<any>, item:any) {
     
       this.isCreateForm = false;
       this.DtoModel.PurchesId = item.purchesId;
       this.DtoModel.Date = item.date;
       this.DtoModel.Total  = item.total;
    	 this.DtoModel.Status  = item.status;
       this.DtoModel.SupplierSupplierId = item.supplierSupplierId;
       this.DtoModel.description = item.description;
        this.DtoModel.Name = item.name;
        this.DtoModel.Invoice = item.invoice;
        this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
          
        );
        console.log(item);
    }

     open(content: TemplateRef<any>) {
       this.isCreateForm = true;
       this.DtoModel.PurchesId = 0,
       this.DtoModel.Date = Date(),
       this.DtoModel.Total  = '',
    	 this.DtoModel.Status  = '',
       this.DtoModel.SupplierSupplierId = '',
       this.DtoModel.description = ''
       this.DtoModel.Name = "";
       this.DtoModel.Invoice = "";
       this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      );
    }




     onSubmit(form: any) {
     
    if (form.valid) {
      
      if(this.isCreateForm === true){
        this.CreateRecord();
      } else {
        this.UpdateRecord();
      }
    } else{
      this.alertService.ShowErrorMessage("Please provide required values");
    }
  }


    CreateRecord(){
       this.DtoModel.Date =null;
     if(this.DtoModel.Total == "" ){
      this.DtoModel.Total = null;
     }
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.createRecord("stock/create", this.DtoModel).subscribe({
      next: (response) => {
        this.getAllStock(false);
        
       this.DtoModel.purches_id = 0,
       this.DtoModel.date_ =null,
       this.DtoModel.Total  = '',
    	 this.DtoModel.Status  = '',
       this.DtoModel.SupplierSupplierId = '',
       this.DtoModel.description = ''
       this.DtoModel.Name = "";
       this.DtoModel.Invoice = "";
        this.alertService.ShowSuccessMessage("Record Created Successfully");
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }


  
    UpdateRecord(){
   
     if(this.DtoModel.Total == "" ){
      this.DtoModel.Total = null;
     }
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.createRecord("stock/update", this.DtoModel).subscribe({
      next: (response) => {
        this.getAllStock(false);
        this.alertService.closeWaitMessage();
        this.alertService.ShowSuccessMessage("Record Updated Successfully");
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }





   getAllSupplerRecords(){
      this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord("supplier/all").subscribe({
      next: (response) => {
       this.allSupplierRecordsArray = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error loading supplier:', err);
      }
    });
  }


    getAllStock(isShowWaitMessage:boolean = true){
      if(isShowWaitMessage) {
        this.alertService.showWaitMessage("Loading...");
      }
      this.apiService.getRecord("stock/all/" +  this.from +"/"+ this.limit).subscribe({
      next: (response) => {
       this.MasterRecordArray = response;
          if(isShowWaitMessage) {

            this.alertService.closeWaitMessage();
          }
      },
      error: (err) => {
          if(isShowWaitMessage) {
            
            this.alertService.closeWaitMessage();
          }
         this.alertService.ShowErrorMessage("Please try again");
        console.log('Error creating supplier:', err);
      }
    });
  }


  OpenPage(prefix:number){
    if(prefix == 1){
      this.from = this.from + this.limit;
      this.getAllStock(true);
    } else{
       this.from = this.from - this.limit;
      this.getAllStock(true);
    }
  }



OpenViewProductModel(model:any , item:any){
  this.allProductsArray = [];
  this.selectedStockName = item.name;
  let url = "stock/getProductbyStockId/" + item.purchesId;
  this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord(url).subscribe({
      next: (response) => {
       this.allProductsArray = response;
        this.alertService.closeWaitMessage();
        this.modalService.open(model, { fullscreen: true }).result.then(
      );
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error loading supplier:', err);
      }
    });

}


  async ActivateStock(item:any){

     let isConfirm =await this.alertService.getConfirmAlert("Activate" , "Do you want to activate");
    
    if(isConfirm === false){
      return;
    }

    let result = await this.alertService.ShowTypingConfirmAlert();
    if(result){

    let url = "stock/activate/" + item.purchesId;
      this.alertService.showWaitMessage("Loading...");
          this.apiService.getRecord(url).subscribe({
          next: (response) => {
          
          this.alertService.closeWaitMessage();
          this.alertService.ShowSuccessMessage("Stock Activated Successfully!");
          },
          error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage(err.error);
            console.error('Error loading supplier:', err);
          }
        });
      }
  }


   async DeActivateStock(item:any){

     let isConfirm =await this.alertService.getConfirmAlert("Deactivate" , "Do you want to deactivate");
    
    if(isConfirm === false){
      return;
    }


    let result = await this.alertService.ShowTypingConfirmAlert();
    if(result){

    let url = "stock/deactivate/" + item.purchesId;
      this.alertService.showWaitMessage("Loading...");
          this.apiService.getRecord(url).subscribe({
          next: (response) => {
          
          this.alertService.closeWaitMessage();
          this.alertService.ShowSuccessMessage("Stock DeActivated Successfully!");
          },
          error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage(err.error);
            console.error('Error loading supplier:', err);
          }
        });
      }
  }


   async ReActivateStock(item:any){

    let isConfirm =await this.alertService.getConfirmAlert("Re-Activate" , "Do you want to activate again");
    
    if(isConfirm === false){
      return;
    }

    let result = await this.alertService.ShowTypingConfirmAlert();
    if(result){

    let url = "stock/reactivate/" + item.purchesId;
      this.alertService.showWaitMessage("Loading...");
          this.apiService.getRecord(url).subscribe({
          next: (response) => {
          
          this.alertService.closeWaitMessage();
          this.alertService.ShowSuccessMessage("Stock ReActivated Successfully!");
          },
          error: (err) => {
            this.alertService.closeWaitMessage();
            this.alertService.ShowErrorMessage(err.error);
            console.error('Error loading supplier:', err);
          }
        });
      }
  }


}
