import { Component, OnInit } from '@angular/core';
import { ProductStore } from '../../../Store/ProductStore';
import Swal from 'sweetalert2';
import { inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataShareService } from '../../../service/data-share.service';
import { AlertService } from '../../../service/alert.service';
import { SavedProductStore } from '../../../Store/SavedProductStore';
import { BillingStore } from '../../../Store/BillingStore ';
@Component({
  selector: 'app-order-summary',
  standalone: false,
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.scss'
})
export class OrderSummaryComponent implements OnInit {

  private modalService = inject(NgbModal);

   constructor(public productstore: ProductStore ,
       public savedcartStore:SavedProductStore,
     private dataShareService:DataShareService ,
     public billingStore : BillingStore,
      private alertService :AlertService) {}


      ngOnInit(): void {
        
      }


  RemoveAll(){
     Swal.fire({
      title: "Clear Cart",
      text: "Do you want to Clear Cart?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
       this.productstore.removeAll();
       this.billingStore.setTotal(this.productstore.GetItemTotalAmount());
       //this.billingStore.reset();
      }
    });
  }

openModel(content: TemplateRef<any>) {
	this.modalService.open(content, { size: 'xl' });
	}

opensmModel(content: TemplateRef<any>) {
	this.modalService.open(content, { size: 'lg' });
	}

  async saveCart(){
  
    if(this.productstore.getAll().length < 1 ){
      this.alertService.ShowErrorMessage("No item to save");
      return;
    }

    const inputValue = "";
    const { value: userText } = await Swal.fire({
    title: "Save Order",
    input: "text",
    inputLabel: "Enter Order Name",
    inputValue,
    showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return "Please type order name!";
        } else{
          let data1 = {key:"SAVE_CART", from:"OrderSummaryComponent" , orderName:value}
          this.dataShareService.setData(data1);
          return ""
        }
      }
    });

  }


  addToCartFromSaved(item:any){
    let data = item.productList;
    this.productstore.removeAll();
    this.productstore.addAll(data);
  }

  removeSavedItem(item:any){

     Swal.fire({
      title: "Clear items",
      text: "Do you want to remove this?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes"
    }).then((result) => {
      if (result.isConfirmed) {
      this.savedcartStore.removeOne(item.id);
      }
    });

    
  }

}
