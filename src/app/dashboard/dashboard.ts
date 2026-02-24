import { Component, OnInit } from '@angular/core';
import { SignIn } from './sign-in/sign-in';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  ngOnInit(): void {
    document.documentElement.setAttribute('data-theme', 'light');
  }

}
