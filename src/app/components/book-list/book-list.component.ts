import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Book } from '../../models/book.model';
import { selectAllBooks, selectReadBooks, selectStats, selectUnreadBooks } from '../../store/books/books.selectors';
import { toggleRead, removeBook } from '../../store/books/books.actions';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    AsyncPipe
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent {
  #store = inject(Store);

  allBooks$: Observable<readonly Book[]> = this.#store.select(selectAllBooks);
  readBooks$: Observable<readonly Book[]> = this.#store.select(selectReadBooks);
  unreadBooks$: Observable<readonly Book[]> = this.#store.select(selectUnreadBooks);
  stats$ = this.#store.select(selectStats);

  filter: 'all' | 'read' | 'unread' = 'all';

  get books$(): Observable<readonly Book[]> {
    switch (this.filter) {
      case 'read':
        return this.readBooks$;
      case 'unread':
        return this.unreadBooks$;
      default:
        return this.allBooks$;
    }
  }

  toggle(id: string): void {
    this.#store.dispatch(toggleRead({ id }))
  }

  remove(id: string): void {
    this.#store.dispatch(removeBook({ id }))
  }

  setFilter(next: 'all' | 'read' | 'unread'): void {
    this.filter = next;
  }
}
