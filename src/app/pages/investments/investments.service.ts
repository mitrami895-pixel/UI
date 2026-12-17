import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';

@Injectable({
  providedIn: 'root'
})
export class InvestmentsService {
  constructor(private apiService: Apiservice) {}

  getInvestments(email: string): Observable<any> {
    return this.apiService.post(`loan/my-loans`, { email });
  }

  getInvestmentCounts(email: string): Observable<any> {
    return this.apiService.post(`loan/my-loans/counts`, { email });
  }
}
