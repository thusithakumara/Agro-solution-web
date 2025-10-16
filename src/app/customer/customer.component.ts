import { Component, inject, OnDestroy, OnInit, ResourceStatus, TemplateRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DataShareService } from '../../service/data-share.service';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
 interface FormCustomerModel {
  name: string;
  phone: string;
  code: string;
  description: string;
  nic: string;
  village:string;
}


@Component({
  selector: 'app-customer',
  standalone: false,
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.scss'
})

 
export class CustomerComponent implements OnInit, OnDestroy {

  dataShareSub!: Subscription;

  model:FormCustomerModel = {
    name: '',
    phone: '',
    code: '',
    description: '',
    nic: '',
    village:''
  };
   submitted = false;
   private modalService = inject(NgbModal);
   @ViewChild('customerModel') myModal!: TemplateRef<any>;
   villageArray : any = null;

  ngOnInit(): void {
    this.getCustomerCount();
  }

  ngOnDestroy(): void {
    if (this.dataShareSub) {
      this.dataShareSub.unsubscribe();
    }
  }



  constructor(private dataShareService:DataShareService , private apiService: ApiService, private alertService:AlertService ){
  this.dataShareSub =  this.dataShareService.currentData.subscribe(response =>{
      if(response != null){
        if(response.key === "OPEN_NEW_CUSTOMER_MODEL"){
          this.getAllVillages();
          this.modalService.open(this.myModal, { centered: true });
        }
      }
    });
  }

  onSubmit(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      alert(this.model.code)
      if(this.model.code.trim()  == "" ){
        this.alertService.ShowErrorMessage("Enter Customer Code");
      } else{
        this.CreateCustomer();
      }

    } else {

      Object.values(form.controls).forEach(ctrl => ctrl.markAsTouched());
    }
  }
  

  CreateCustomer(){

      let customer =  {
      "customer_id": 0,
      "name": this.model.name,
      "village": this.model.village,
      "phone": this.model.phone,
      "code": this.model.code,
      "description":this.model.description,
      "status_": "ACTIVE",
      "nic": this.model.nic
    }

  
      this.alertService.showWaitMessage("Please wait");
      this.apiService.createRecord("customer/create", customer ).subscribe({
      next: (response) => {
        this.alertService.closeWaitMessage();
        this.alertService.ShowSuccessMessage("Customer record created Successfully");
         this.getCustomerCount();
         this.onFormReset();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }


  onFormReset(){
    this.submitted = false;
    this.model.name = "";
    this.model.description = "";
    this.model.nic = "";
    this.model.phone = "";
    
  }
  onReset(form: NgForm) {
    form.resetForm();
    this.submitted = false;
  }


  allowOnlyNumber(event: any) {
  const charCode =  event.keyCode;
  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
  }
}

  validateNic(event: any) {
  const charCode =  event.keyCode;


  if (charCode < 48 || charCode > 57) {
    if(this.model.nic.length != 10){
      event.preventDefault();
    }
  }

}


  
  getCustomerCount(){
    
      this.apiService.getRecord("customer/count" ).subscribe({
      next: (response) => {
      if(response != null){
        this.model.code = response + 1 + "";
      }
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }


   getAllVillages(){
      if(this.villageArray !== null){
        return;
      }
      this.alertService.showWaitMessage("Please wait");
      this.apiService.getRecord("common/village" ).subscribe({
      next: (response) => {
        this.villageArray = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }




}
