import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {

  constructor() { }

  
 getSriLankaDateTime(): string {
  const now = new Date();
  // Sri Lanka = UTC +5:30 → 330 minutes
  const sriLankaOffset = 330;
  const localOffset = now.getTimezoneOffset(); // difference from UTC in minutes
  const sriLankaTime = new Date(now.getTime() + (sriLankaOffset + localOffset) * 60000);
  
  // Convert to ISO format with 'Z' suffix
  return sriLankaTime.toISOString();
}
}
