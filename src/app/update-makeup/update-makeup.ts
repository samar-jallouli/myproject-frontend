import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { Genre } from '../model/genre.model'; // FIX: Import from correct path

@Component({
  selector: 'app-update-makeup',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './update-makeup.html',
  styles: [``],
})
export class UpdateMakeupComponent implements OnInit {
  myForm!: FormGroup;
  genres: Genre[] = [];
  currentMakeup!: Makeup;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private makeupService: MakeupService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // FIX: Get genres correctly
    this.makeupService.listeGenres().subscribe({
      next: (data) => this.genres = data,
      error: (err) => console.error(err)
    });

    // Get current makeup
    const id = this.activatedRoute.snapshot.params['id'];
    const foundMakeup = this.makeupService.consulterMakeup(Number(id));
    
    if (!foundMakeup) {
      alert('Makeup non trouvé!');
      this.router.navigate(['makeups']);
      return;
    }
    
    this.currentMakeup = foundMakeup;

    // Format date for input
    const d = new Date(this.currentMakeup.dateCreation!);
    const formattedDate = `${d.getFullYear()}-${(d.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;

    // Initialize form
    this.myForm = this.fb.group({
      idMakeup: [this.currentMakeup.idMakeup, Validators.required],
      nomMakeup: [this.currentMakeup.nomMakeup, [Validators.required, Validators.minLength(3)]],
      prix: [this.currentMakeup.prix, [Validators.required, Validators.min(1)]],
      disponibiliteStock: [this.currentMakeup.disponibiliteStock, Validators.required],
      dateCreation: [formattedDate, Validators.required],
      email: [this.currentMakeup.email, [Validators.required, Validators.email]],
      idGenre: [this.currentMakeup.Genre?.idGenre, Validators.required],
    });
  }

  updateMakeup(): void {
    if (this.myForm.invalid) return;

    const formValues = this.myForm.getRawValue();

    const updatedMakeup: Makeup = {
      idMakeup: formValues.idMakeup,
      nomMakeup: formValues.nomMakeup,
      prix: formValues.prix,
      disponibiliteStock: formValues.disponibiliteStock,
      dateCreation: new Date(formValues.dateCreation),
      email: formValues.email,
      Genre: this.genres.find(g => g.idGenre === Number(formValues.idGenre))! 
    };

    // FIX: Subscribe to the Observable
    this.makeupService.updateMakeup(updatedMakeup).subscribe({
      next: () => {
        console.log('Makeup mis à jour avec succès :', updatedMakeup);
        this.router.navigate(['makeups']);
      },
      error: (err) => console.error(err)
    });
  }
}