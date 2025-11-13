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


getSriLankaDateDiff(dte: Date): number {
  const now = new Date();

  // Sri Lanka is UTC+5:30, i.e., +330 minutes from UTC
  const sriLankaOffset = 330;
  const localOffset = now.getTimezoneOffset();

  // Convert current local time to Sri Lanka time
  const sriLankaTime = new Date(now.getTime() + (sriLankaOffset + localOffset) * 60000);

  // Calculate the difference in milliseconds
  const diffMs = sriLankaTime.getTime() - new Date(dte).getTime();

  // Convert milliseconds to days
  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  return diffDays;
}

 toISOStringFromDateString(dateString: string): string {
  // Ensure valid input
  if (!dateString || !/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    throw new Error("Invalid date format. Expected YYYY-MM-DD");
  }
  // Create a Date object (interpreted as UTC midnight)
  const date = new Date(dateString + "T00:00:00Z");
  return date.toISOString();
}

  getLoginUserId():number{
  let user = localStorage.getItem("USER_DATA_ID");
  let userId = Number(user);
  return userId
}


getSriLankaDateDiffString(dte: Date) {
  const now = new Date();

  // Sri Lanka is UTC+5:30 (330 minutes ahead of UTC)
  const sriLankaOffset = 330;
  const localOffset = now.getTimezoneOffset();

  // Convert local time to Sri Lanka time
  const sriLankaTime = new Date(now.getTime() + (sriLankaOffset + localOffset) * 60000);

  // Calculate difference in milliseconds
  const diffMs = sriLankaTime.getTime() - new Date(dte).getTime();

  // Convert milliseconds → total hours
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  // Extract days and remaining hours
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  let dteStr = " " + days + " Days and " +  hours + " Hours";
  return dteStr;
}

getTotalHours(date: Date): number {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime(); // difference in milliseconds
  const diffHours = diffMs / (1000 * 60 * 60); // convert ms → hours
  return Math.floor(diffHours); // round down to full hours
}

}
