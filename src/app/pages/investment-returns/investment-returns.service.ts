import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';
import { InvestmentReturn } from './data/investment-returns.types';

@Injectable({
  providedIn: 'root'
})
export class InvestmentReturnsService {
  constructor(private apiService: Apiservice) {}

  getReturns(email: string): Observable<InvestmentReturn[]> {
    return this.apiService.post<any>(`loan/investment-returns-history`, { email }).pipe(
      map((res) => (Array.isArray(res?.data) ? res.data : []))
    );
  }
}
