import { Component, inject, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { UtilityService } from '../../service/UtilityService';
import { CategoryModel } from '../../models/CategoryModel';

@Component({
  selector: 'app-category',
  standalone: false,
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent implements OnInit {

  categorystatus = "";
  categoryname = "";
  categoryId = 0;
  categoryResult:any = null;
  model:any = null;
  isCreateForm = false;

    private modalService = inject(NgbModal);


    constructor(private apiService: ApiService,
        private utilityService :UtilityService,
        private alertService :AlertService){
          
    }

      ngOnInit(): void {
        this.loadAllCategory(true);
      }
   


    loadAllCategory(isLoading:boolean){
     
      let endPoint = "category/all";
      if(isLoading){
        this.alertService.showWaitMessage("Please wait...");
      }

      this.apiService.getRecord(endPoint).subscribe({
        next: (response) => {
          this.categoryResult = response;
            if(isLoading){
              this.alertService.closeWaitMessage();
            }

        },
        error: (err) => {
          this.alertService.ShowErrorMessage("Please try again");
          console.error('Error searchInvoice:', err);
        }
      });
  } 




 openCreateCategoryModel(myModal:any){
  this.categoryId = 0;
  this.categoryname = "";
  this.categorystatus = "";
    this.isCreateForm = true;
     this.model = this.modalService.open(myModal, { centered: true ,size:"lg"});
 }


  openUpdateCategoryModel(myModal:any , item:any){
    this.isCreateForm = false;
    this.categoryId = item.category_id;
    this.categoryname = item.name;
    this.categorystatus = item.status_;
     this.model = this.modalService.open(myModal, { centered: true ,size:"lg"});
 }




  onSubmit(form: NgForm) {
    
    const categoryModel: CategoryModel = {
      categoryId: this.categoryId,
      categoryName: form.value.name,
      status: form.value.status
    };


      let endPoint = "category/createOrUpdate";
      this.alertService.showWaitMessage("Please wait...");
      this.apiService.createRecord(endPoint, categoryModel).subscribe({
        next: (response) => {
          this.loadAllCategory(false);
          this.model.close();
          this.alertService.closeWaitMessage();
          this.categoryname = "";
          this.categorystatus = "";
          this.alertService.ShowSuccessMessage("Category Created Successfully");
        },
        error: (err) => {
          this.alertService.ShowErrorMessage("Please try again");
          console.error('Error searchInvoice:', err);
        }
      });

  }



  

}
