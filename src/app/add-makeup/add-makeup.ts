import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MakeupService } from '../services/makeup.service';
import { Makeup } from '../model/makeup.model';
import { Genre } from '../model/genre.model'; // FIX: Import from correct path

@Component({
  selector: 'app-add-makeup',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-makeup.html',
})
export class AddMakeupComponent implements OnInit {
  myForm!: FormGroup;
  genres: Genre[] = [];
  allMakeups: Makeup[] = []; // Add this to store makeups

  constructor(
    private makeupService: MakeupService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Load genres
    this.makeupService.listeGenres().subscribe({
      next: (data) => (this.genres = data),
      error: (err) => console.error(err)
    });

    // Load makeups for ID validation
    this.makeupService.listeMakeups().subscribe({
      next: (data) => (this.allMakeups = data),
      error: (err) => console.error(err)
    });

    // Initialize reactive form
    this.myForm = this.formBuilder.group({
      idMakeup: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      nomMakeup: ['', [Validators.required, Validators.minLength(3)]],
      prix: ['', [Validators.required, Validators.min(1)]],
      dateCreation: ['', Validators.required],
      disponibiliteStock: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      idGenre: ['', Validators.required],
    });
  }

  addMakeup(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    const formValues = this.myForm.value;

    // FIX: Check if ID exists using the loaded array
    const existingIds = this.allMakeups.map(m => m.idMakeup);
    if (existingIds.includes(Number(formValues.idMakeup))) {
      alert('Cet ID existe déjà ! Veuillez en choisir un autre.');
      return;
    }

    // Find genre
    const genreSelected = this.genres.find(g => g.idGenre === Number(formValues.idGenre));
    if (!genreSelected) {
      alert('Veuillez choisir un genre !');
      return;
    }

    const makeupToAdd: Makeup = {
      idMakeup: Number(formValues.idMakeup),
      nomMakeup: formValues.nomMakeup,
      prix: Number(formValues.prix),
      dateCreation: new Date(formValues.dateCreation),
      disponibiliteStock: formValues.disponibiliteStock,
      Genre: genreSelected,
      email: formValues.email
    };

    // FIX: Subscribe to the Observable
    this.makeupService.ajouterMakeup(makeupToAdd).subscribe({
      next: () => {
        this.router.navigate(['makeups']);
      },
      error: (err) => console.error(err)
    });
  }
}