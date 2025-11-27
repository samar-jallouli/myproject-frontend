import { Component,OnInit , signal } from '@angular/core';
import { RouterOutlet, RouterLink , Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {
  protected readonly title = signal('Gestion des maquillages');
  constructor(public authService: Auth, private router: Router) {}
  
ngOnInit () {
let isloggedin: string;
let loggedUser:string;
isloggedin = localStorage.getItem('isloggedIn') !;
loggedUser = localStorage.getItem('loggedUser') !;
if (isloggedin!="true" || !loggedUser)
this.router.navigate(['/login']);
else
this.authService.setLoggedUserFromLocalStorage(loggedUser);
}


  onLogout() {
    this.authService.logout();
  }

}