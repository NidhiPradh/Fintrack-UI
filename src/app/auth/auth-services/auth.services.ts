import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
@Injectable({
  providedIn: 'root'
})

export class AuthService {

    private baseUrl = 'https://localhost:54008/api/auth';
    constructor(private http: HttpClient) { }
        signIn(data : any): Observable<any> {
            return this.http.post(`${this.baseUrl}/login`, data);
        }
        signUp(data:any): Observable<any> {
            return this.http.post(`${this.baseUrl}/register`, data);
        }
    saveToken(token: string){
        localStorage.setItem('token', token);
    }
    getToken():string | null{
        return localStorage.getItem('token');
    }
    isLoggedIn(): boolean {
        const token = this.getToken();
        return !!token;
    }
    logout(): void {

    localStorage.removeItem('token');
}
}