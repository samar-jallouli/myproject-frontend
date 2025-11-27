import { Genre } from "./makeup-genre.model";

export class Makeup {
  idMakeup!: number;
  nomMakeup!: string;
  prix!: number;  // <-- change string to number
  dateCreation!: Date;
  disponibiliteStock!: string;
  Genre!: Genre;
  email!: string;
}
