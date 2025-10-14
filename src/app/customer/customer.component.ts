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
    nic: ''
  };
   submitted = false;
   private modalService = inject(NgbModal);
   @ViewChild('customerModel') myModal!: TemplateRef<any>;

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
          this.modalService.open(this.myModal, { centered: true });
        }
      }
    });
  }

    onSubmit(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      console.log('Form value', this.model);
      // do something with the model (send to API, etc.)
      alert('Form submitted successfully!');
      // optionally reset:
      // form.resetForm();
    } else {
      // mark all controls as touched to show validation errors
      Object.values(form.controls).forEach(ctrl => ctrl.markAsTouched());
    }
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



  
  getCustomerCount(){
    
      this.apiService.getRecord("customer/count" ).subscribe({
      next: (response) => {
      if(response != null){
        this.model.code = response + 1;
      }
       console.log(response)
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.error('Error in loadAllProduct:', err);
      }
    });
  }


}
