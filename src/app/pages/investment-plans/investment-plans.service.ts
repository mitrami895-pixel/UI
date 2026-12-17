import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';
import { InvestmentPlan } from './data/investment-plans.types';

export interface CreatePlanHistoryPayload {
  email: string;
  planId: string;
  amount: number;
  tenureMonths: number;
}

@Injectable({
  providedIn: 'root'
})
export class InvestmentPlansService {
  constructor(private apiService: Apiservice) {}

  getPlans(): Observable<InvestmentPlan[]> {
    return this.apiService.post<any>(`loan/investment-plans`, {}).pipe(
      map((res) => (Array.isArray(res?.data) ? res.data : []))
    );
  }

  createPlanHistory(payload: CreatePlanHistoryPayload): Observable<any> {
    return this.apiService.post(`loan/investment-plans-history/create`, payload);
  }

  getPlanHistory(email: string): Observable<any[]> {
    return this.apiService.post<any>(`loan/investment-plans-history`, { email }).pipe(
      map((res) => (Array.isArray(res?.data) ? res.data : []))
    );
  }
}
