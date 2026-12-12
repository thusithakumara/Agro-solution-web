import { Component, inject, OnInit } from '@angular/core';
import { AlertService } from '../../service/alert.service';
import { ApiService } from '../../service/api.service';
import { ModalDismissReasons, NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormControl } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, EMPTY, from, of, Subscription, switchMap } from 'rxjs';
import { DataShareService } from '../../service/data-share.service';

@Component({
  selector: 'app-more-actions',
  standalone: false,
  templateUrl: './more-actions.component.html',
  styleUrl: './more-actions.component.scss'
})
export class MoreActionsComponent implements OnInit {

  private modalService = inject(NgbModal);
  invoiceNumber = new FormControl('INV-0005');
  invoiceData: any= null;
 private dataSubscription!: Subscription;

 constructor(private alertService: AlertService , private apiService: ApiService, private dataShareService:DataShareService
   
  ){

  }

  ngOnInit(): void {
  //  this.dataSubscription = this.dataShareService.currentData.subscribe(result =>{

  //  });
  }

  OnOpenMoreActions(content:any){
    this.modalService.open(content, { size: 'lg' });
  }









}
