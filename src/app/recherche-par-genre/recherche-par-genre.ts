import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Makeup } from '../model/makeup.model';
import { Genre } from '../model/genre.model';
import { MakeupService } from '../services/makeup.service';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recherche-par-genre.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParGenreComponent implements OnInit {
  makeups: Makeup[] = []; // Initialize as empty array
  IdGenre!: number;
  genres: Genre[] = [];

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

    // Subscribe to genres observable
    this.makeupService.listeGenres().subscribe({
      next: (data) => (this.genres = data),
      error: (err) => console.error(err)
    });

    this.makeups = [];
  }

  onChange(): void {
    if (!this.IdGenre) {
      this.makeups = [];
      return;
    }
    
    // FIX: Properly subscribe to the Observable
    this.makeupService.rechercherParGenre(this.IdGenre).subscribe({
      next: (data) => (this.makeups = data),
      error: (err) => console.error(err)
    });
  }

  supprimerMakeup(makeup: Makeup): void {
    const conf = confirm("Êtes-vous sûr de supprimer ce maquillage ?");
    if (!conf) return;

    // FIX: Subscribe to the Observable
    this.makeupService.supprimerMakeup(makeup).subscribe({
      next: () => {
        // Update the filtered list after deletion
        if (this.IdGenre) {
          this.makeupService.rechercherParGenre(this.IdGenre).subscribe({
            next: (data) => (this.makeups = data),
            error: (err) => console.error(err)
          });
        }
      },
      error: (err) => console.error(err)
    });
  }
}