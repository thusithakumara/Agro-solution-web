import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { BillingStore } from '../../Store/BillingStore ';
import { ProductStore } from '../../Store/ProductStore';
import { ToolModel } from '../../models/ToolModel';
import { NgForm } from '@angular/forms';



@Component({
  selector: 'app-renting-tool',
  standalone: false,
  templateUrl: './renting-tool.component.html',
  styleUrl: './renting-tool.component.scss'
})
export class RentingToolComponent implements OnInit {

      limit = 10;
      from = 0;
      ToolsArray:any = [];
      status ="ACTIVE";
      toolsCount: number = 0;
      curruntPage:number = 1;
      allPages:number = 0;
      submitted = false;
      isUpdate:boolean = false;
      isSearch:boolean = false;
      searchText = "";


    private modalService = inject(NgbModal);

    tool: ToolModel = {
      name: '',
      code: '',
      description: '',
      day_price: null,
      panalty: null,
      retingToolId: 0,
      status: ''
    };

    constructor(private alertService: AlertService , private apiService: ApiService ,public cartStore: ProductStore, 
      public billingStore : BillingStore, private router:Router ){

     }

    ngOnInit(): void {
      this.GetAllToolsCount();
      this.GetAllTools(true);
    }


    GetAllTools(isLoading:boolean){
      if(isLoading){
        this.alertService.showWaitMessage("Please wait...");
      }
      this.searchText = "";
        this.isSearch = false;
        let endPointPrefix = "tools/all/" + this.status + "/" + this.from  + "/" + this.limit;
        this.apiService.getRecord(endPointPrefix ).subscribe({
        next: (response) => {
          if(response !== null) {

           this.ToolsArray = response.map((item: any) => ({
            ...item,
            isExpand: false
          }));

          } 
           if(isLoading){
             this.alertService.closeWaitMessage();
            }
        },
        error: (err) => {
            this.alertService.ShowErrorMessage("Please try again");
          console.error('Error summary:', err);
        }
      });
    }


     GetAllToolsCount(){
        
        let endPointPrefix = "tools/count/" + this.status;
        this.apiService.getRecord(endPointPrefix ).subscribe({
        next: (response) => {
          if(response !== null) {
            this.toolsCount = response;
            this.allPages = Math.ceil(this.toolsCount / this.limit)
          } 
         
        },
        error: (err) => {
           
            console.error('Error GetAllToolsCount:', err);
        }
      });
    }

    onClickAddButton(model:any){
      this.modalService.open(model, { ariaLabelledBy: 'modal-basic-title' }).result.then(	);
      this.isUpdate = false;
    }

    onClickUpdateButton(model:any , item:any){
      this.modalService.open(model, { ariaLabelledBy: 'modal-basic-title' }).result.then(	);
      this.isUpdate = true;
      this.tool.name = item.name;
      this.tool.code = item.code;
      this.tool.description = item.description;
      this.tool.day_price = item.day_price;
      this.tool.panalty = item.panalty;
      this.tool.retingToolId = item.retingToolId;
      this.tool.status = item.status;
    }

     resetForm() {
      this.submitted = false;
      this.tool.code = '';
      this.tool.name = '';
      this.tool.description = '';
      this.tool.day_price = null;
      this.tool.panalty= null;
      
     }
     

      onSubmit(form: NgForm) {
        if(form.valid){
          if(this.isUpdate){
             this.updateTool(this.tool);
          } else{ 
             this.tool.status = 'ACTIVE';
             this.tool.retingToolId = 0;
            this.CreateNewTool(this.tool);
          }

        } else{
          this.alertService.ShowErrorMessage("Form is invalid");
        }
      }


      onChangeCodeFocus(){
            if(this.tool.code.trim() != ""){
              
            let endPointPrefix = "tools/code/" + this.tool.code;
            this.apiService.getRecord(endPointPrefix ).subscribe({
            next: (response) => {
              if(response !== null) {
              this.alertService.ShowErrorMessage("Code is invalid");
              this.tool.code = '';
              } 
            
            },
            error: (err) => {
              if(err.status != 404){
                console.log(err)
                console.error('Error onChangeCodeFocus:', err);
              }
            }
          });
        }
      }



      CreateNewTool(data:any){
          this.alertService.showWaitMessage("Please wait...");
          let endPointPrefix = "tools/create/";
          this.apiService.createRecord(endPointPrefix,data ).subscribe({
          next: (response) => {
            this.alertService.closeWaitMessage();
            if(response !== null) {
              this.GetAllTools(false);
              this.alertService.ShowSuccessMessage("Tool Registered Successfully");
              this.GetAllToolsCount();
              this.resetForm();
              this.submitted = false;
            } 
          },
          error: (err) => {
            if(err.status === 400){
                 this.alertService.ShowErrorMessage("Tool code already exists.");
            } else{
              this.alertService.ShowErrorMessage("Please try again");
              console.error('Error summary:', err);
            }

          }
        });
      }

      updateTool(data:any){
          this.alertService.showWaitMessage("Please wait...");
          let endPointPrefix = "tools/update";
          this.apiService.createRecord(endPointPrefix,data ).subscribe({
          next: (response) => {
            this.alertService.closeWaitMessage();
            if(response !== null) {
              this.GetAllTools(false);
              this.alertService.ShowSuccessMessage("Tool Updated Successfully");
              this.submitted = false;
            } 
          },
          error: (err) => {
              this.alertService.ShowErrorMessage("Please try again");
              console.error('Error summary:', err);
          }
        });
      }



      loadPage(prefix:number){

        if(prefix == 1){
          this.from = this.limit + this.from;
          this.curruntPage++;
          this.GetAllTools(true);
          this.GetAllToolsCount();
        } else{
           this.from = this.from - this.limit;
          this.curruntPage--;
          this.GetAllTools(true);
          this.GetAllToolsCount();
        }
      }


      searchTool(){
        if(this.searchText.trim() !== "" ){
            this.alertService.showWaitMessage("Please wait...");
            this.isSearch = true;
            let endPointPrefix = "tools/search/" + this.status + "/" + this.searchText;
            this.apiService.getRecord(endPointPrefix ).subscribe({
            next: (response) => {
              if(response !== null) {
                this.ToolsArray = response.map((item: any) => ({
                ...item,
                isExpand: false
              }));
              } 
              this.alertService.closeWaitMessage();
            },
            error: (err) => {
                this.alertService.ShowErrorMessage("Please try again");
              console.error('Error summary:', err);
            }
          });
        }
      }


      explandOrCollaps(item:any, isExpand:boolean){
        if(isExpand){
          item.isExpand = false;
        } else{
          item.isExpand = true;
        }
      }
}
