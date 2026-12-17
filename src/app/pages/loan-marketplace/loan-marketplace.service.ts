import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';
import { BorrowerLoanDetail } from './data/loan-detail.types';
import { BorrowerLoanListing } from './data/loan-marketplace.types';

export interface InvestItem {
  loanId: string;
  amount: number;
}

@Injectable({ providedIn: 'root' })
export class LoanMarketplaceService {
  constructor(private apiService: Apiservice) {}

  getListings(): Observable<BorrowerLoanListing[]> {
    return this.apiService.post<any>(`loan/marketplace/list`, {}).pipe(
      map((res) => (Array.isArray(res?.data) ? res.data : []))
    );
  }

  getLoanDetail(loanId: string): Observable<BorrowerLoanDetail | null> {
    return this.apiService.post<any>(`loan/marketplace/detail`, { loanId }).pipe(
      map((res) => (res?.data ? (res.data as BorrowerLoanDetail) : null))
    );
  }

  createInvestments(email: string, investments: InvestItem[]): Observable<any> {
    return this.apiService.post(`loan/invest`, { email, investments });
  }
}
