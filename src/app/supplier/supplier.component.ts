import { Component, OnInit, TemplateRef } from '@angular/core';
import {  inject, signal, WritableSignal } from '@angular/core';
import { ApiService } from '../../service/api.service';
import { AlertService } from '../../service/alert.service';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2'


@Component({
  selector: 'app-supplier',
  standalone: false,
  templateUrl: './supplier.component.html',
  styleUrl: './supplier.component.scss'
})
export class SupplierComponent implements OnInit {

  allRecordsArray:any =[];
  isCreateForm = true;
  openModel:any = null;

constructor(private apiService: ApiService , private alertService:AlertService){

}

ngOnInit(): void {
  this.getAllRecords();
}



private modalService = inject(NgbModal);

  model: any = {
      supplier_id:0,
      name: '',
      phone: '',
      address: '',
      description: ''
  };


  open(content: TemplateRef<any>) {
      this.isCreateForm = false;
      this.model.supplier_id = 0;
      this.model.name = "";
      this.model.phone = "";
      this.model.address = "";
      this.model.description = "";
      this.isCreateForm = true;
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      );
    }


  openUpdateForm(content: TemplateRef<any>, item:any) {
      this.isCreateForm = false;
      this.model.supplier_id = item.supplier_id;
      this.model.name = item.name;
      this.model.phone = item.phone;
      this.model.address = item.address;
      this.model.description = item.description;
     this.openModel = this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
        
      );
    }

 onSubmit(form: any) {
    if (form.valid) {
      
      if(this.isCreateForm === true){
        this.CreateRecord();
      } else {
        this.updateRecord();
      }
    } else{
      this.alertService.ShowErrorMessage("Please provide required values");
    }
  }




  getAllRecords(){
      this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord("supplier/all").subscribe({
      next: (response) => {
       this.allRecordsArray = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }


    reloadGrid(){
     
      this.apiService.getRecord("supplier/all").subscribe({
      next: (response) => {
       this.allRecordsArray = response;
     
      },
      error: (err) => {
       
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }



  CreateRecord(){
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.createRecord("supplier/create", this.model).subscribe({
      next: (response) => {
        this.alertService.ShowSuccessMessage("Record Created Successfully");
        this.model.name = "";
        this.model.phone = "";
        this.model.address = "";
        this.model.description = "";
        this.allRecordsArray.unshift(response);
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }



  updateRecord(){
     this.alertService.showWaitMessage("Please wait...");
    this.apiService.updateRecord("supplier/update", this.model).subscribe({
      next: (response) => {
        this.reloadGrid();
        this.alertService.closeWaitMessage();
        this.alertService.ShowSuccessMessage("Record Updated Successfully");
      },
      error: (err) => {
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error creating supplier:', err);
      }
    });
  }


  numberOnly(event: KeyboardEvent): boolean {
  const charCode = event.which ? event.which : event.keyCode;
  // Allow only numbers (0-9)
  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
    return false;
  }
  return true;
}


}
