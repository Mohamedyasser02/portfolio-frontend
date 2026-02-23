import { Component, OnInit } from '@angular/core';
import { SignIn } from './sign-in/sign-in';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [SignIn,RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  ngOnInit(): void {
    document.documentElement.setAttribute('data-theme', 'light');
  }

}
