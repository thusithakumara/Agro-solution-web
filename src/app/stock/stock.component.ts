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
    isCreateForm :boolean = false;
    
      DtoModel: any = {
      PurchesId:1,
      Date : '',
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
    this.getAllStock();
    this.getAllSupplerRecords();
    }

     openUpdateForm(content: TemplateRef<any>, item:any) {
      console.log(item)
      this.isCreateForm = false;
       this.DtoModel.PurchesId = item.purchesId,
       this.DtoModel.Date = item.date,
       this.DtoModel.Total  = item.total,
    	 this.DtoModel.Status  = item.status,
       this.DtoModel.SupplierSupplierId = item.supplierSupplierId,
       this.DtoModel.description = item.description
        this.DtoModel.Name = item.name;
       this.DtoModel.Invoice = item.invoice;
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
        
      );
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
   
     if(this.DtoModel.Total == "" ){
      this.DtoModel.Total = null;
     }
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.createRecord("stock/create", this.DtoModel).subscribe({
      next: (response) => {
        this.getAllStock();
        this.alertService.closeWaitMessage();
        
       this.DtoModel.purches_id = 0,
       this.DtoModel.date_ = Date(),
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
        this.getAllStock();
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


    getAllStock(){
      this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord("stock/all/" +  this.from +"/"+ this.limit).subscribe({
      next: (response) => {
       this.MasterRecordArray = response;
       console.log(response);
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.log('Error creating supplier:', err);
      }
    });
  }


  OpenPage(prefix:number){
    if(prefix == 1){
      this.from = this.from + this.limit;
      this.getAllStock();
    } else{
       this.from = this.from - this.limit;
      this.getAllStock();
    }
  }

}
