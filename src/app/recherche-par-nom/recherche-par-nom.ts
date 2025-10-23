import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Makeup } from '../model/makeup.model';
import { MakeupService } from '../services/makeup.service';
import { SearchFilterPipe } from "../search-filter-pipe";



@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styleUrls:[ './rechercheN.css']
})
export class RechercheParNom implements  OnInit{
  nomMakeup!: string;
  allMakeups!: Makeup[];
  makeups: Makeup[] = []; 
  searchTerm!: string;
  IdGenre!: number;


  constructor(private makeupService: MakeupService) {}
  ngOnInit(): void {
      this.makeupService.listeMakeups1().subscribe (events => {
      console.log(events);
      this.makeups = events;
    })
  }

  onKeyUp(filterText: string) {
    this.makeups = this.allMakeups.filter(item =>
      item.nomMakeup.toLowerCase().includes(filterText));
  }
    
}
