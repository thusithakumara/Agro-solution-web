import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';
import { RentDetails, RentItem } from '../../../models/RentDetails';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal,NgbModalRef  } from '@ng-bootstrap/ng-bootstrap';
import { UtilityService } from '../../../service/UtilityService';


export interface CartItem{
  name:string;
  price:number;
  code:string;
  toolId:number
}  

@Component({
  selector: 'app-tool-cart',
  standalone: false,
  templateUrl: './tool-cart.component.html',
  styleUrl: './tool-cart.component.scss'
})
export class ToolCartComponent implements OnInit {

      CartArray:any = [];
      CustomerData:any = null;
      private modalService = inject(NgbModal);
      description = "";
      advanceAmount = 0;
      private modalRef?: any = null;;
           

  constructor(private alertService: AlertService , private apiService: ApiService, private dataShareService: DataShareService ,private utilityService: UtilityService ){
  
  }
  

  ngOnInit(): void {
    
    this.dataShareService.currentData.subscribe(data => {
      if(data !== null){
        if(data.key === "ADD_TOOL_TO_CART"){
          this.addToCart(data.data);
        }
      }
    });
    
  }


  addToCart(item:any){
    
    const foundedItem = this.CartArray.find((x: CartItem) => x.toolId === item.retingToolId);
    if(foundedItem !== undefined){
      this.alertService.ShowInfoMessage("Dublicate item", "Item alredy in Cart");
      return;
    }
    let itemData :CartItem = {
      name: item.name,
      price: item.day_price,
      code: item.code,
      toolId: item.retingToolId
    }
    this.CartArray.push(itemData);

  }


  removeFromCart(index:number){
    this.CartArray.splice(index, 1);
  }

 clearCart(){
  this.CartArray = [];
 }


 get totalPrice(): number {
    return this.CartArray.reduce((sum: any, item: { price: any; }) => sum + item.price, 0);
  }

 openSelectCustomer(){
  let data = {key:"OPEN_SELECT_CUSTOMER_MODEL"}
  this.dataShareService.setData(data);
 }

 receiveCustomer(customer:any){
  this.CustomerData = customer;
 }

 openModel(content: TemplateRef<any>) {

    if(this.CartArray.length == 0 ){
        this.alertService.ShowErrorMessage("Select Tools First !");
    } else if(this.CustomerData == null){
      this.alertService.ShowErrorMessage("Select Customer First !");
    }
    else {
    
     this.modalRef = this.modalService.open(content, {
      backdrop: 'static'
    });
    }
 }

  validateOrder(){
    if(this.description.trim() == "" ){
      this.alertService.ShowErrorMessage("Enter Description");
    } else {
      this.SaveOrder();
    }
  }


  private SaveOrder(){
   
     let cartData:RentDetails = {
        rentDetailsId: 0,
        date_: this.utilityService.getSriLankaDateTime() + "",
        description: this.description,
        status: 'ACTIVE',
        returnOn: null,
        total: this.totalPrice,
        advance_amount:this.advanceAmount,
        paymentStatus: 'PENDING',
        customerId: this.CustomerData.customer_id,
        userId: this.utilityService.getLoginUserId(),
        userOnReturn: null,
        toolItems: []
      }

      for(let i = 0; i < this.CartArray.length; i++ ){
       
        let toolItem: RentItem = {
          id: 0,
          status_: 'ACTIVE',
          rent_details_id: 0,
          tool_id: this.CartArray[i].toolId
        }
        cartData.toolItems.push(toolItem);
      }

    
        let endPointPrefix = "api/rentdetails/create";
        this.apiService.createRecord(endPointPrefix, cartData ).subscribe({
        next: (response) => {
         this.alertService.ShowSuccessMessage("Order Completed Successfully");     
         this.clearAll();    
        },
        error: (err) => {
            this.alertService.ShowErrorMessage("Please try again");
          console.error('Error SaveOrder:', err);
        }
      });
  }


  clearAll(){
    this.CustomerData = null;
    this.CartArray = [];
    this.advanceAmount = 0;
    this.description = "";
    this.modalRef.close();
  }

}
