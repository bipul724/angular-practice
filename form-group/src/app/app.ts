import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  loginForm = new FormGroup({
    name : new FormControl('',[Validators.required]),
    email : new FormControl('',[Validators.required,Validators.email]),
    password : new FormControl('',[Validators.required,Validators.minLength(5)
    ])
  })

  get name(){ return this.loginForm.get('name')}
  get email(){ return this.loginForm.get('email')}
  get password(){ return this.loginForm.get('password')}
  
  handleProfile(){
    console.log("data in console", this.loginForm.value)
  }
}
