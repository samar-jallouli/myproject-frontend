import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpdateGenre } from '../update-genre/update-genre';
import { Genre } from '../model/genre.model';
import { MakeupService } from '../services/makeup.service';

@Component({
  selector: 'app-liste-genres',
  standalone: true,
  imports: [CommonModule, UpdateGenre],
  templateUrl: './liste-genres.html',
  styles: [``]
})
export class ListeGenresComponent implements OnInit {
  genres: Genre[] = []; // Remove ! and initialize as empty array
  updatedGenre: Genre = { idGenre: 0, nomGenre: '' };
  ajout: boolean = true;

  constructor(private makeupService: MakeupService) {}

  ngOnInit(): void {
    this.chargerGenres();
  }

  genreUpdated(genre: Genre) {
    // FIX: Subscribe to the Observable
    this.makeupService.updateGenre(genre).subscribe({
      next: () => {
        this.chargerGenres(); // Reload the genres after update
      },
      error: (err) => console.error(err)
    });

    // Reset form
    this.updatedGenre = { idGenre: 0, nomGenre: '' };
    this.ajout = true;
  }

  chargerGenres() {
    this.makeupService.listeGenres().subscribe({
      next: (data) => {
        this.genres = data;
        console.log('Genres chargés:', this.genres);
      },
      error: (err) => console.error(err),
    });
  }

  updateGenre(genre: Genre) {
    this.updatedGenre = genre;
    this.ajout = false;
  }

  // ADD THIS MISSING METHOD FOR THE TEMPLATE:
  trackByGenreId(index: number, genre: Genre): number {
    return genre.idGenre;
  }
}