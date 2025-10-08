import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataShareService {

  constructor() { }

  private dataSource = new Subject<any>();
  currentData = this.dataSource.asObservable();
  private data:any;


  getData(){
    return this.data;
  }

  setData(newData:any){
    this.dataSource.next(newData);
  }

  getClickEvent():Observable<any>{
    return this.dataSource.asObservable();
  }
}
