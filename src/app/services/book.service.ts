import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  collectionData,
  deleteDoc,
  doc,
  updateDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private booksRef;

  constructor(private firestore: Firestore) {
    this.booksRef = collection(this.firestore, 'livres');
  }

  getBooks(): Observable<Book[]> {
    return collectionData(this.booksRef, { idField: 'id' }) as Observable<Book[]>;
  }

  addBook(book: Book) {
    return addDoc(this.booksRef, {
      ...book,
      createdAt: new Date()
    });
  }

  deleteBook(id: string) {
    return deleteDoc(doc(this.firestore, `livres/${id}`));
  }

  updateBook(id: string, data: Partial<Book>) {
    return updateDoc(doc(this.firestore, `livres/${id}`), data);
  }
}