import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Apiservice } from '@/service/apiservice';
import { PlanReturn } from './data/plan-returns.types';

@Injectable({
  providedIn: 'root'
})
export class PlanReturnsService {
  constructor(private apiService: Apiservice) {}

  getReturns(email: string): Observable<PlanReturn[]> {
    return this.apiService.post<any>(`loan/plan-returns-history`, { email }).pipe(
      map((res) => (Array.isArray(res?.data) ? res.data : []))
    );
  }
}
