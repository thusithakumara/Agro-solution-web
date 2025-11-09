import { Component, OnInit } from '@angular/core';
import { AlertService } from '../../../service/alert.service';
import { ApiService } from '../../../service/api.service';
import { DataShareService } from '../../../service/data-share.service';


@Component({
  selector: 'app-all-tools',
  standalone: false,
  templateUrl: './all-tools.component.html',
  styleUrl: './all-tools.component.scss'
})
export class AllToolsComponent implements OnInit{

  ToolsArray:any = [];
  isSearch:boolean = false;
  searchText = "";

   constructor(private alertService: AlertService , private apiService: ApiService, private dataShareService: DataShareService  ){

     }

    ngOnInit(): void {
    this.GetAllTools(true);
    }

    GetAllTools(isLoading:boolean){
      if(isLoading){
        this.alertService.showWaitMessage("Please wait...");
      }
     
       
        let endPointPrefix = "tools/all/all/0/10";
        this.apiService.getRecord(endPointPrefix ).subscribe({
        next: (response) => {
          if(response !== null) {
            this.ToolsArray = response;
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

   searchTool(){
        if(this.searchText.trim() !== "" ){
            this.alertService.showWaitMessage("Please wait...");
            this.isSearch = true;
            let endPointPrefix = "tools/search/all/" + this.searchText;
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

   addToCart(item:any){
    let data = {key:"ADD_TOOL_TO_CART" , data: item}
    this.dataShareService.setData(data);
   }


}
