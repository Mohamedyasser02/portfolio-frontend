import { Component } from '@angular/core';
import { Header } from "../header/header";
import { 
  faGithub, 
  faLinkedin, 
  faGoogle
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faGoogle = faGoogle;
  contact =false;

  contactMe():void{
    this.contact = !this.contact;
  }
}
