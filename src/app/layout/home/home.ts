import { Component, OnInit, signal } from '@angular/core';
import { Header } from "../header/header";
import { Router } from '@angular/router';
import { 
  faGithub, 
  faLinkedin, 
  faGoogle
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IContact } from '../../../core/Model/contact';
import { ContactService } from '../../../core/services/contact.service';
@Component({
  selector: 'app-home',
  imports: [FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faGoogle = faGoogle;
  contact =false;
  contacts = signal<IContact[]>([]);
  contactInfo !: {name : string,link:string}[];
  constructor(private contactService: ContactService) {}
  ngOnInit(): void {
    this.contactService.getContacts().subscribe((res) => {
      this.contacts.set(res as IContact[]);
      this.handleContacts();
    });
  }
  
  handleContacts(): void {
    this.contactInfo = this.contacts().map((c) => ({ name: c.name.toLowerCase(), link: c.link }));
    console.log(this.contactInfo);
  }

  contactMe():void{
    this.contact = !this.contact;
  }
  downloadCV() {
    const link = this.contactInfo.find(c => c.name === 'cv')?.link;
    if (link) {
      window.open(link, '_blank');
    }
  }
  gitHub(){
    const link = this.contactInfo.find(c => c.name === 'github')?.link;
    if (link) {
      window.open(link, '_blank');
    }
  }
  linkedIn(){
    const link = this.contactInfo.find(c => c.name === 'linkedin')?.link;
    if (link) {
      window.open(link, '_blank');
    }
  }
  google(){
    const link = this.contactInfo.find(c => c.name === 'gmail')?.link;
    if (link) {
      window.open(link, '_blank');
    }
  }
}
