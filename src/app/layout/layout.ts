import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Home } from "./home/home";

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Home],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
