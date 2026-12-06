import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  loginForm = new FormGroup({
    name : new FormControl('Bipul'),
    email : new FormControl(''),
    password : new FormControl('')
  })

  handleProfile(){
    console.log("data in console", this.loginForm.value)
  }
}
