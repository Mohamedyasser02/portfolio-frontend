import { Component, OnInit } from '@angular/core';
import { SignIn } from './sign-in/sign-in';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";

@Component({
  selector: 'app-dashboard',
  imports: [SignIn, RouterOutlet, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  ngOnInit(): void {
    document.documentElement.setAttribute('data-theme', 'light');
  }

}
