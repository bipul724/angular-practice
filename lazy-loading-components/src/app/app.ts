import { Component, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  @ViewChild('container',{read:ViewContainerRef}) 
  container: ViewContainerRef | undefined;


  async loadUserDetails(){
    this.container?.clear();
    console.log("Hello");
    const {UserDetails} = await import('./user-details/user-details')
    this.container?.createComponent(UserDetails)
    
  }
}
