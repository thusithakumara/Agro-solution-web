import { Component } from '@angular/core';

@Component({
  selector: 'app-rented-tool-list',
  standalone: false,
  templateUrl: './rented-tool-list.component.html',
  styleUrl: './rented-tool-list.component.scss'
})
export class RentedToolListComponent {

  searchText = "";
  isSearch : boolean = false;


  searchTool(){

  }


  GetAllTools(showLoading:boolean){

  }
  

}
