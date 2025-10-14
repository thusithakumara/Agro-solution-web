import { Component, computed, OnInit } from '@angular/core';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, OperatorFunction } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import Swal from 'sweetalert2'
import {  inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit {

   stocksarray: { name: string; purchesId: any }[] = []
   stockFormatter = (x: { name: string }) => x.name;
   selectedStock:any = {};
   categoryArray:any = [];
   productsMasterArray: any[] = [];
   lightColorsArray: string[] = [
  '#FFB6C1', '#FFA07A', '#FFDAB9', '#EEE8AA', '#FFFACD', '#FFFFE0', '#E0FFFF',
  '#B0E0E6', '#ADD8E6', '#87CEFA', '#AFEEEE', '#F0FFF0', '#F5FFFA', '#E6E6FA',
  '#FFE4E1', '#FAF0E6', '#FFF5EE', '#FFEBCD', '#FFEFD5', '#FDF5E6', '#F0F8FF',
  '#F8F8FF', '#F5F5DC', '#FAEBD7', '#F5DEB3', '#F0E68C', '#E6E6FA', '#D8BFD8',
  '#DDA0DD', '#EE82EE', '#DA70D6', '#FFB6C1', '#FFC0CB', '#FFE4E1', '#FFF0F5',
  '#FFF5EE', '#F5FFFA', '#F0FFF0', '#E0FFFF', '#AFEEEE', '#B0E0E6', '#ADD8E6',
  '#87CEFA', '#87CEEB', '#4682B4', '#B0C4DE', '#D3D3D3', '#C0C0C0', '#DCDCDC',
  '#F5F5F5', '#FFFACD', '#FAFAD2', '#FFEFD5', '#FFE4B5', '#FFDAB9', '#FFE4C4',
  '#FFEBCD', '#FFF8DC', '#FFF5EE', '#F5DEB3', '#FFE4E1', '#FFDAB9', '#EEDD82',
  '#FAF0E6', '#FDF5E6', '#FFFAF0', '#FFFFF0', '#F0F8FF', '#E6E6FA', '#FFF0F5',
  '#F0FFF0', '#F5FFFA', '#E0FFFF', '#AFEEEE', '#B0E0E6', '#ADD8E6', '#87CEFA',
  '#F0F8FF', '#F8F8FF', '#F5F5DC', '#FAEBD7', '#FFE4E1', '#FFF0F5', '#FFF5EE',
  '#FFEBCD', '#FFEFD5', '#FDF5E6', '#FAFAD2', '#FFFACD', '#FFE4B5', '#FFDAB9',
  '#FFE4C4', '#FFF8DC', '#F5DEB3', '#FFE4E1', '#EEDD82', '#FAF0E6', '#FDF5E6',
  '#FFFAF0', '#FFFFF0'
];

private modalService = inject(NgbModal);
actionName = "";
number1 = signal(0);
number2 =  signal(0);
numberSum = computed(() => this.number1() + this.number2());
inputNumber = "";
 

 product: any = {
    id: '0',
    name: '',
    description: '',
    status_: '',
    stock_price: '',
    selling_price: '',
    product_code: '',
    stockCount: '',
    org_code: '',
    mfd_date: '',
    exp_date: '',
    unit_description: '',
    is_loose_product: false,
    category_category_id: '',
  	purches_purches_id:'',
  	purches_purches_Name:'',
    bg_color:''
  };

 constructor(private apiService: ApiService , private alertService:AlertService){
    
 }


  ngOnInit(): void {
    this.getAllCategory();
  }




  onSubmit(form: any) {
  
    if(this.product.mfd_date >= this.product.exp_date ){
             this.alertService.ShowErrorMessage("Expiring date must be larger !");
        }
       
        let stokPrice = this.product.stock_price ?? 0;
        let sellPrice = this.product.selling_price ?? 0;
        let stockName = this.selectedStock.name ?? "";
        let today = new Date();

        if(this.product.name.trim() == ""){
          this.alertService.ShowErrorMessage("Name is requred !");
        } else if (this.product.status_ == "" ){
          this.alertService.ShowErrorMessage("Status is requred !");
        } else if (this.product.stock_price == "" ){
           this.alertService.ShowErrorMessage("stock price is requred !");
        }else if (this.product.selling_price == "" ){
           this.alertService.ShowErrorMessage("Selling price is requred !");
        }else if (this.product.mfd_date.trim() == "" ){
           this.alertService.ShowErrorMessage("Manufactureing date requred !");
        }else if (this.product.exp_date.trim() == "" ){
           this.alertService.ShowErrorMessage("Expire Date requred !");
        }else if (this.product.is_loose_product == "" ){
           this.alertService.ShowErrorMessage("Is loose product is requred !");
        }else if (this.product.category_category_id == "" ){
           this.alertService.ShowErrorMessage("Category is requred !");
        } else if(stockName == "" ){
           this.alertService.ShowErrorMessage("Stock is requred !");
        } else if(stokPrice >= sellPrice ){
           this.alertService.ShowErrorMessage("Selling price must be larger than stock price");
        } else if(this.product.mfd_date >= this.product.exp_date ){
             this.alertService.ShowErrorMessage("expiry date must be larger !");
        } else if(this.product.mfd_date > today){
          this.alertService.ShowErrorMessage("Manufacture date cannot be furure");
         } else if(this.product.stockCount < 1){
          this.alertService.ShowErrorMessage("Please enter Item Count ");
         
        } else{
         let colorCode =  this.getBackgroundColor(this.product.name, this.product.stock_price, this.product.selling_price);
         this.product.bg_color = colorCode;
          this.product.purches_purches_id = this.selectedStock.purchesId;
          this.product.purches_purches_Name = this.selectedStock.name;
          const copy = { ...this.product };
          this.productsMasterArray.unshift(copy);
        }

  }



  getBackgroundColor(name:string, stockprice:any, sellingprice:any){
    
    const foundItem = this.productsMasterArray.find(
      item => item.name === name && item.stock_price === stockprice && item.selling_price == sellingprice
    );
      if(foundItem == undefined){
        
        if(this.productsMasterArray.length == 0){
            console.log("iiiiii")
          return "#EEE8AA";

        } else  {

            for (let i = 0; i < this.lightColorsArray.length; i++) {
               const foundColor = this.productsMasterArray.find( item => item.bg_color === this.lightColorsArray[i] );
               if(foundColor == undefined ){
                return this.lightColorsArray[i];
               }
             }

        }

      } else{
        return foundItem.bg_color;
      }
      
    
  }


   getAllCategory(){
      this.alertService.showWaitMessage("Loading...");
      this.apiService.getRecord("category/all/ACTIVE").subscribe({
      next: (response) => {
        this.categoryArray = response;
        this.alertService.closeWaitMessage();
      },
      error: (err) => {
        this.alertService.closeWaitMessage();
         this.alertService.ShowErrorMessage("Please try again");
        console.log('Error creating supplier:', err);
      }
    });
  }

  ascending:boolean = true;

  shortByName(prefix:string){
 
    let aa = prefix; 
    if (this.ascending) {
      this.productsMasterArray.sort((a, b) => {
        if (typeof a[aa] === 'string') {
          return a[aa].localeCompare(b[aa]);
        }
        return a[aa] - b[aa];
      });
    } else {
      this.productsMasterArray.sort((a, b) => {
        if (typeof a[aa] === 'string') {
          return b[aa].localeCompare(a[aa]);
        }
        return b[aa] - a[aa];
      });
    }
    this.ascending = !this.ascending;

  }


  removeItem(index:number){
      Swal.fire({
        title: "Remove Item",
        text: "Do you want to remove this record?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes"
      }).then((result) => {
        if (result.isConfirmed) {
          
          this.productsMasterArray.splice(index,1);
        }
      });
  }

  copyItem(index:number){
    let item = this.productsMasterArray[index];
      const copy = { ...item };
      this.product = copy;
  }

  confirmSaveAll(){
    let numberResult =  signal(Number(this.inputNumber));
    
    if(this.numberSum() != numberResult()){
      this.alertService.ShowErrorMessage("Invalid answer");
    } else {
      this.saveAllRecord();
    }
  }


    confirmClearAll(){
    let numberResult =  signal(Number(this.inputNumber));
    if(this.numberSum() != numberResult()){
      this.alertService.ShowErrorMessage("Invalid answer");
    } else {
      this.productsMasterArray =[];
    }
  }

clearProductForm(){
  this.product.id = '0';
  this.product.name = '';
  this.product.description = '';
  this.product.status_ = '';
  this.product.stock_price = '';
  this.product.selling_price = '';
  this.product.product_code = '';
  this.product.org_code = '';
  this.product.mfd_date = '';
  this.product.exp_date = '';
  this.product.unit_description = '';
  this.product.is_loose_product = '';
  this.product.category_category_id = '';
  this.product.purches_purches_id = '';
  this.product.purches_purches_Name = '';
  this.product.bg_color = '';
}
 

 saveAllRecord(){
     this.alertService.showWaitMessage("Please wait...");
     this.apiService.createRecord("product/create", this.productsMasterArray ).subscribe({
        next: (response) => {
          this.productsMasterArray = [];
          this.alertService.closeWaitMessage();
          this.alertService.ShowSuccessMessage("Records saved successfully");
        },
        error: (err) => {
           this.alertService.closeWaitMessage();
          console.log('Error save product', err);
        }
      });
 }


searchStock: OperatorFunction<string, readonly { name: string; purchesId: any }[]> = 
  (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      map((term) => {
      if(term.length > 2){
        this.loadStocks(term);
      }

        if (term === '') {
          return [];
        }

        const results = this.stocksarray
          .filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1)
          .slice(0, 10);

        return results;
      }),
    );


    loadStocks(keyword:string){
        this.apiService.getRecord("stock/search/" + keyword ).subscribe({
        next: (response) => {
          const combined = [...this.stocksarray, ...response];
          const unique = combined.filter(
            (item, index, self) =>
              index === self.findIndex((t) => t.purchesId === item.purchesId)
          );

          this.stocksarray = unique;
        
        },
        error: (err) => {
          console.log('Error loading stocks:', err);
        }
      });
    }
	

    openModel(content: TemplateRef<any>, prefix:string) {
        this.actionName = prefix;
        this.inputNumber = "";
        this.number1.set(this.getRandomInt(0,9));
        this.number2.set(this.getRandomInt(1,5));
        this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then();
	  }

  getRandomInt(min: number, max: number): number {
     return Math.floor(Math.random() * (max - min + 1)) + min;
  }
	

  ClearForm(){
    this.clearProductForm();
  }

}

  

