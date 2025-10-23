import { Injectable } from '@angular/core';
import { Makeup } from '../model/makeup.model';
import { Genre } from '../model/makeup-category.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MakeupService {
  makeups: Makeup[] = [];
  makeup!: Makeup;
  genres: Genre[] = [];
  makeupsRecherche: Makeup[] = [];  

  constructor() {
    this.genres = [
      { idGenre: 1, nomGenre: "eyes" },
      { idGenre: 2, nomGenre: "lips" },
      { idGenre: 3, nomGenre: "cheeks" },
      { idGenre: 4, nomGenre: "fullface" }
    ];

    
  this.makeups = [
  // 👁️ Eyes
  {
    idMakeup: 1,
    nomMakeup: "Mascara Volume Extrême",
    prix: "45",
    dateCreation: new Date("2025-07-12"),
    disponibiliteStock: "En stock",
    Genre: { idGenre: 1, nomGenre: "eyes" }
  },
  {
    idMakeup: 2,
    nomMakeup: "Eyeliner Precision",
    prix: "35",
    dateCreation: new Date("2025-04-10"),
    disponibiliteStock: "En stock limité",
    Genre: { idGenre: 1, nomGenre: "eyes" }
  },

  // 👄 Lips Products
  {
    idMakeup: 3,
    nomMakeup: "Rouge à Lèvres Mat",
    prix: "55",
    dateCreation: new Date("2025-05-14"),
    disponibiliteStock: "En stock",
    Genre: { idGenre: 2, nomGenre: "lips" }
  },

  // 💄 Lips Products
  {
    idMakeup: 4,
    nomMakeup: "Gloss Brillant",
    prix: "40",
    dateCreation: new Date("2025-10-05"),
    disponibiliteStock: "En stock",
    Genre: { idGenre: 2, nomGenre: "lips" }
  },
  {
    idMakeup: 5,
    nomMakeup: "contour as marron",
    prix: "6",
    dateCreation: new Date("2025-11-18"),
    disponibiliteStock: "épuisé",
    Genre: { idGenre: 2, nomGenre: "lips" }
  },
];

}

  listeMakeups1(): Observable<Makeup[]> {
    return of(this.makeups);}

  supprimerMakeup(makeup: Makeup) { //supprimer le produit prod du tableau produits 
    const index = this.makeups.indexOf(makeup, 0); if (index > -1) { this.makeups.splice(index, 1); }
    //ou Bien /* this.produits.forEach((cur, index) => 
    // { if(prod.idProduit === cur.idProduit) { this.produits.splice(index, 1); } }); */ 
  }


  listeMakeups(): Makeup[] { return this.makeups; }


  ajouterMakeup(prod: Makeup) { this.makeups.push(prod); }


  consulterMakeup(id: number): Makeup { this.makeup = this.makeups.find(p => p.idMakeup == id)!; return this.makeup; }

  updateMakeup(makeup: Makeup) {
    
    const index = this.makeups.indexOf(makeup, 0);
    if (index > -1) {
      this.makeups.splice(index, 1); //supprimer l'ancien éléments
      this.makeups.splice(index, 0, makeup); // insérer le nouvel élément
    }
  }


  listeGenres(): Genre[]
   { return this.genres; }


  consulterGenre(id:number): Genre { return this.genres.find(cat => cat.idGenre == id)!; }

   rechercherParGenre(idGenre: number): Makeup[] {
    this.makeupsRecherche = [];
    this.makeups.forEach((cur, index) => {
      if (idGenre == cur.Genre?.idGenre) {
        console.log("cur " + cur);
        this.makeupsRecherche.push(cur);
      }
    });
    return this.makeupsRecherche;
  }

  rechercherParNom(nom: string): Makeup[] {
    this.makeupsRecherche = this.makeups.filter(makeup => 
      makeup.nomMakeup.toLowerCase().includes(nom.toLowerCase())
    );
    return this.makeupsRecherche;
  }

}
