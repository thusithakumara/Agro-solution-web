import { Component, OnInit } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';
import { RentDetails, RentItem } from '../../../models/RentDetails';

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

      cartData:RentDetails={
        rentDetailsId: 0,
        date: '',
        description: '',
        status: '',
        returnOn: '',
        total: 0,
        paymentStatus: '',
        retingToolId: 0,
        customerId: 0,
        userId: 0,
        userOnReturn: 0,
        toolItems: []
      }
     

      constructor(private alertService: AlertService , private apiService: ApiService, private dataShareService: DataShareService  ){
  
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
}
