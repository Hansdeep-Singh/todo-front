import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, throwError } from 'rxjs';
import { ApiUrl } from '../constants/constant';
import { ITodo } from '../interfaces/interface';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  public get = (controller: string, action: string): Observable<ITodo> => this.http.get<ITodo>(ApiUrl + `${controller}/${action}`).pipe(catchError(this.handleError));
  public getAll = (controller: string, action: string): Observable<ITodo[]> => this.http.get<ITodo[]>(ApiUrl + `${controller}/${action}`).pipe(catchError(this.handleError));
  public add(controller: string, action: string, model?: ITodo): Observable<any> {
    const route = `${controller}/${action}/`;
    return this.http.post<any>(ApiUrl + route, model).pipe(catchError(this.handleError));
  }
  public delete = (controller: string, action: string, todoId?: number): Observable<any> => this.http.delete<any>(ApiUrl + `${controller}/${action}/${todoId}`).pipe(catchError(this.handleError));
  private handleError(error: HttpErrorResponse) {
    if (error.status === 0) {
      console.error('An error occurred:', error.error);
    } else {
      console.error(
        `Backend returned code ${error.status}, body was: `, error.error);
    }
    return throwError(() => new Error('Something bad happened; please try again later.'));
  }
}
