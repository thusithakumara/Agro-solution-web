import { Component, inject, OnDestroy, OnInit, ResourceStatus, TemplateRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DataShareService } from '../../service/data-share.service';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { BillingStore } from '../../Store/BillingStore ';
 interface FormCustomerModel {
  id:number;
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
   saveAndAddcustomerModel: any = null;;
  model:FormCustomerModel = {
    id:0,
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
   @ViewChild('customerAddModel') saveAndAddModal!: TemplateRef<any>;
   villageArray : any = null;
aa:any 
  ngOnInit(): void {
    this.getCustomerCount();
  }

  ngOnDestroy(): void {
    if (this.dataShareSub) {
      this.dataShareSub.unsubscribe();
    }
  }



  constructor(private dataShareService:DataShareService , private apiService: ApiService,  public billingStore : BillingStore, private alertService:AlertService ){
  this.dataShareSub =  this.dataShareService.currentData.subscribe(response =>{
      if(response != null){
        if(response.key === "OPEN_NEW_CUSTOMER_MODEL"){
          this.getAllVillages();
          this.modalService.open(this.myModal, { centered: true });
        }
         if(response.key === "OPEN_CUSTOMER_ADD_SAVE_MODEL"){
         
          this.getAllVillages();
         this.saveAndAddcustomerModel =  this.modalService.open(this.saveAndAddModal, { centered: true });
        }
      }
    });
  }

  onSubmit(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      if(this.model.code.trim()  == "" ){
        this.alertService.ShowErrorMessage("Enter Customer Code");
      } else{
        this.CreateCustomer();
      }

    } else {

      Object.values(form.controls).forEach(ctrl => ctrl.markAsTouched());
    }
  }
  


    onSubmitAndAdd(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      if(this.model.code.trim()  == "" ){
        this.alertService.ShowErrorMessage("Enter Customer Code");
      } else{
       
        this.CreateAndAddCustomer();

      }

    } else {

      Object.values(form.controls).forEach(ctrl => ctrl.markAsTouched());
    }
  }

    CreateAndAddCustomer(){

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
      
          let customerId = response.customer_id;
          let customerName = response.name;
          this.billingStore.setCustomer(customerId,customerName);
         this.getCustomerCount();
        this.saveAndAddcustomerModel.close()
        this.modalService
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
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
    this.getCustomerCount();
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

  searchCustomer(){

     this.alertService.showWaitMessage("Please wait");
      this.apiService.getRecord("customer/phone/" + this.model.phone ).subscribe({
      next: (response) => {
       if(response !== null ){
        this.SetCustomerModel(response);
        this.alertService.closeWaitMessage();
       } else{
        this.ReSetCustomerModel();
        this.getCustomerCount();
        this.alertService.closeWaitMessage();
       }
        console.log(response);
      },
      error: (err) => {
        this.ReSetCustomerModel();
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });

  }

isCustomerFound:boolean = false;
  private SetCustomerModel(item:any){
    if(item !== null){
      this.model.code = item.code;
      this.model.nic = item.nic;
      this.model.phone = item.phone;
      this.model.name = item.name;
      this.model.village = item.village;
      this.model.id = item.customer_id;
      this.isCustomerFound = true;
    }
  }

    private ReSetCustomerModel(){
    
      this.model.code = '';
      this.model.nic = '';
     // this.model.phone = '';
      this.model.name = '';
      this.model.village = '';
      this.model.id = 0;
      this.isCustomerFound = false;
    
  }


    AddCustomerToBill(){
      let customerId = this.model.id;
     let customerName = this.model.name;
     this.billingStore.setCustomer(customerId,customerName);
     this.ReSetCustomerModel();
    }



}
