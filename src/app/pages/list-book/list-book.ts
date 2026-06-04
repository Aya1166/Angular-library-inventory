import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-list-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-book.html'
})
export class ListBook {

  books$;

  constructor(private bookService: BookService) {
    this.books$ = this.bookService.getBooks();
  }

  deleteBook(id: string) {
    this.bookService.deleteBook(id);
  }

  toggleEtat(book: any) {
    const newEtat = book.etat === 'neuf' ? 'usé' : 'neuf';
    this.bookService.updateBook(book.id, { etat: newEtat });
  }
}