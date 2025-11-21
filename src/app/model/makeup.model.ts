import { Genre } from "./makeup-category.model";

export class Makeup {
  idMakeup!: number;
  nomMakeup!: string;
  prix!: string;
  dateCreation!: Date;
  disponibiliteStock!: string;
  Genre!: Genre;
  email!:string
}