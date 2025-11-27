import { Component, OnInit } from '@angular/core';
import { User } from '../model/user.model';
import { FormsModule } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styles: [``]
})

export class Login implements OnInit {
  user : User = new User();
  erreur : number =0;

  constructor(private authservice: Auth, private router: Router) { }

  ngOnInit(): void {

  }

  onLoggedin() { 
    const isValidUser = this.authservice.SignIn(this.user);
    if (isValidUser) {
      this.router.navigate(['/']); 
    } else {
      this.erreur = 1;
    }
      }
}