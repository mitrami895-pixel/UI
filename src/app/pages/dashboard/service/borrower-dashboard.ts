import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';

@Injectable({
  providedIn: 'root'
})
export class BorrowerDashboard {
  constructor(private apiService: Apiservice) {}

  getDashboard(email: string): Observable<any> {
    return this.apiService.post(`user/dashboard`, { email });
  }

  getMyInvestmentCounts(email: string): Observable<any> {
    return this.apiService.post(`loan/my-loans/counts`, { email });
  }
}
