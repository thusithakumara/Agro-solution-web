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

    supplierArray:any =[];
    allRecordsArray:any =[];
    private modalService = inject(NgbModal);
    isCreateForm :boolean = false;
    
      DtoModel: any = {
      purches_id:0,
      date_ : '',
      total : '',
    	status_ : '',
      supplier_supplier_id: '',
      description: '',
    	name :''
  };

    
    constructor(private apiService: ApiService , private alertService:AlertService){
    
    }


    ngOnInit(): void {
    this.getAllSupplier();
    }

     openUpdateForm(content: TemplateRef<any>, item:any) {
      // this.isCreateForm = false;
      // this.model.supplier_id = item.supplier_id;
      // this.model.name = item.name;
      // this.model.phone = item.phone;
      // this.model.address = item.address;
      // this.model.description = item.description;
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
        
      );
    }

     open(content: TemplateRef<any>) {
       this.isCreateForm = true;
       this.DtoModel.purches_id = 0,
       this.DtoModel.date_ = '',
       this.DtoModel.total  = '',
    	 this.DtoModel.status_  = '',
       this.DtoModel.supplier_supplier_id = '',
       this.DtoModel.description = ''
       this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      );
    }




     onSubmit(form: any) {
    if (form.valid) {
      
      if(this.isCreateForm === true){
       // this.CreateRecord();
      } else {
      //  this.updateRecord();
      }
    } else{
      this.alertService.ShowErrorMessage("Please provide required values");
    }
  }



    getAllSupplier(){
      this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord("supplier/all").subscribe({
      next: (response) => {
       this.supplierArray = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }

}
