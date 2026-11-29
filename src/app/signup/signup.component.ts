 import { Component } from '@angular/core';
import { LoginModel } from '../models/LoginModel';
 import { SharedModule } from '../shared/shared-module';
import { AuthService } from '../auth/auth-services/auth.services';
import { NgForm } from '@angular/forms';
 @Component({
    selector: 'app-signup',
    standalone: false,
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
 })

export class SignupComponent{
    user: LoginModel = { email: '', password: '', fullName: '' };
    constructor(private signupService: AuthService) { }
    onSubmit(form: NgForm) {
        this.signupService.signUp(this.user).subscribe({
            next:(res)=>{
                console.log('Signup successful', res);
                console.log(this.user);
            },
            error:(error)=>{
                console.log('Signup failed', error);
            }
        })
        
    }
}