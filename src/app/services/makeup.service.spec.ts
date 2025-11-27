import { Makeup } from '../model/makeup.model'; 
import { Genre } from '../model/genre.model';

describe('Makeup model', () => {
  it('should create a Makeup instance', () => {
    const genre: Genre = { idGenre: 1, nomGenre: 'lips' };
    
    const makeup = new Makeup();
    makeup.idMakeup = 1;
    makeup.nomMakeup = 'Lipstick';
    makeup.prix = 19.99;    
    makeup.dateCreation = new Date('2025-06-15');
    makeup.disponibiliteStock = 'En stock';
    makeup.Genre = genre;
    makeup.email = 'samarjallouli54@gmail.com';

    expect(makeup).toBeTruthy();
    expect(makeup.nomMakeup).toBe('Lipstick');
    expect(makeup.Genre.nomGenre).toBe('lips');
  });

});