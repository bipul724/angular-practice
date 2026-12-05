import { LowerCasePipe, UpperCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TrimTextPipe } from './custom-pipe/trim-text-pipe';
import { Header } from './components/header/header';

@Component({
  imports: [RouterOutlet, TrimTextPipe,
     UpperCasePipe, LowerCasePipe, RouterLink,Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = signal("code step by step")
}
