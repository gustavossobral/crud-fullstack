import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, tap, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly API = 'http://localhost:3000/user';

  private _refreshNeeded$ = new Subject<void>();

  get refreshNeeded$() {
    return this._refreshNeeded$;
  }

  constructor(private http: HttpClient) {}

  //fazer requisição POST
  save(user: any): Observable<any> {
    return this.http.post<any>(this.API, user).pipe(
      tap(() => {
        this._refreshNeeded$.next();
      }),
    );
  }

  //fazer requisição GET
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.API);
  }

  //fazer DELETE por id
  delete(userId: string): Observable<any> {

    const url = `${this.API}/${userId}`;

    return this.http.delete<any>(url).pipe(
      tap(() => {
        this._refreshNeeded$.next();
      }),
    );
  }

  //fazer PATCH por id
  update(userId: string, user: any): Observable<any> {

    const url = `${this.API}/${userId}`;

    return this.http.patch<any>(url,user).pipe(
      tap(() => {
        this._refreshNeeded$.next();
      }),
    );
  }
}
