import { Component, OnInit } from '@angular/core';
import {SharedModule} from '../shared/shared-module';
import { LoginModel } from '../models/LoginModel';
import { AuthService,  } from '../auth/auth-services/auth.services';
import { NgForm } from '@angular/forms';
import {Router} from '@angular/router';
@Component({
  selector: 'app-signin',
  standalone: false,
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent  {  
    
    constructor(private signinService: AuthService, private router: Router) { }
    user : LoginModel = {email:'', password:''};
   isLoading: boolean = false;
   errorMessage: string = '';
    onSubmit(form:NgForm) {
        
    // Validate form data
    if (!this.user.email || !this.user.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }
   this.signinService.signIn(this.user).subscribe({
    next:(response)=>{
      //isLoading = true;
      this.signinService.saveToken(response.token);
      this.router.navigate(['/dashboard']);
          console.log('Login Details:', response);

    },
    error:(error)=>{
          console.log('Login failed', error);
    }
   })
   
    }
}