import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-book.html'
})
export class AddBook {

  book = {
    titre: '',
    auteur: '',
    isbn: '',
    etat: 'neuf',
    possesseur: ''
  };

  constructor(private bookService: BookService) {}

  addBook() {
    this.bookService.addBook(this.book).then(() => {
      alert('Livre ajouté !');

      this.book = {
        titre: '',
        auteur: '',
        isbn: '',
        etat: 'neuf',
        possesseur: ''
      };
    });
  }
}