import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-makeups',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './makeups.html',
  styleUrls: ['./makeups.css']
})
export class MakeupsComponent implements OnInit {
  makeups: Makeup[] = [];

  constructor(
    private makeupService: MakeupService,
    public auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    const loggedIn = this.auth.isloggedIn || localStorage.getItem('isloggedIn') === 'true';
    if (!loggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.makeupService.listeMakeups().subscribe({
      next: (data) => this.makeups = data,
      error: (err) => console.error(err)
    });
  }

  supprimerMakeup(makeup: Makeup): void {
    const conf = confirm("Êtes-vous sûr de supprimer ce maquillage ?");
    if (conf) {
      this.makeupService.supprimerMakeup(makeup).subscribe(() => {
        this.makeups = this.makeups.filter(m => m.idMakeup !== makeup.idMakeup);
      });
    }
  }

  // Add this method for status styling
  getStatusClass(status: string): string {
    switch(status?.toLowerCase()) {
      case 'disponible':
        return 'badge bg-success';
      case 'en stock':
        return 'badge bg-success';
      case 'en commande':
        return 'badge bg-warning';
      case 'rupture':
        return 'badge bg-danger';
      case 'bientôt disponible':
        return 'badge bg-info';
      default:
        return 'badge bg-secondary';
    }
  }
}