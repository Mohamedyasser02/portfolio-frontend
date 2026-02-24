import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../../core/services/login.service';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn implements OnInit {
  ngOnInit(): void {
    document.documentElement.setAttribute('data-theme', 'light');

  }


  constructor(private loginService: LoginService, private router: Router) {}
  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });



  login(){
    this.loginService.adminLogin(this.loginForm.value.username!, this.loginForm.value.password!).subscribe(
      res => {
        const token = (res as any).token;
        localStorage.setItem('authToken', token);
        this.router.navigate(['/dashboard/handle-projects']);
      }
      );
  }
}
