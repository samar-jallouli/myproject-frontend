import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Makeup } from '../model/makeup.model';
import { Genre } from '../model/genre.model';

@Injectable({
  providedIn: 'root'
})
export class MakeupService {
  makeups: Makeup[] = [];
  genres: Genre[] = [
    { idGenre: 1, nomGenre: 'Lips' },
    { idGenre: 2, nomGenre: 'Cheeks' },
    { idGenre: 3, nomGenre: 'Eyes' },
  ];

  constructor() {
    // Example initial data
    this.makeups = [
      {
        idMakeup: 1,
        nomMakeup: 'Lipstick Rouge',
        prix: 20,
        dateCreation: new Date('2025-06-01'),
        disponibiliteStock: 'Disponible',
        Genre: { idGenre: 1, nomGenre: 'Lips' },
        email: 'lip@gmail.com'
      },
      {
        idMakeup: 2,
        nomMakeup: 'Blush Rose',
        prix: 15,
        dateCreation: new Date('2025-02-17'),
        disponibiliteStock: 'Disponible',
        Genre: { idGenre: 2, nomGenre: 'Cheeks' },
        email: 'blush@gmail.com'
      }
    ];
  }

  // List all makeups as Observable
  listeMakeups(): Observable<Makeup[]> {
    return of(this.makeups);
  }

  // Add new makeup and return Observable
  ajouterMakeup(m: Makeup): Observable<Makeup> {
    this.makeups.push(m);
    return of(m);
  }

  // Remove makeup and return Observable
  supprimerMakeup(m: Makeup): Observable<void> {
    const index = this.makeups.indexOf(m);
    if (index > -1) this.makeups.splice(index, 1);
    return of();
  }

  // Update makeup
  updateMakeup(m: Makeup): Observable<Makeup> {
    const index = this.makeups.findIndex(x => x.idMakeup === m.idMakeup);
    if (index > -1) {
      this.makeups[index] = m;
    }
    return of(m);
  }

  // List all genres as Observable
  listeGenres(): Observable<Genre[]> {
    return of(this.genres);
  }

  // Consult genre by ID
  consulterGenre(id: number): Genre | undefined {
    return this.genres.find(g => g.idGenre === id);
  }

  // Search makeups by genre
  rechercherParGenre(idGenre: number): Observable<Makeup[]> {
    const filtered = this.makeups.filter(m => m.Genre.idGenre === idGenre);
    return of(filtered);
  }

  // ADD THESE MISSING METHODS:
  consulterMakeup(id: number): Makeup | undefined {
    return this.makeups.find(m => m.idMakeup === id);
  }

  updateGenre(genre: Genre): Observable<Genre> {
    const index = this.genres.findIndex(g => g.idGenre === genre.idGenre);
    if (index > -1) {
      this.genres[index] = genre;
    }
    return of(genre);
  }
}