import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BooksState } from './books.reducer';
import { Book } from '../../models/book.model';

export const selectBooksState = createFeatureSelector<BooksState>('books');

export const selectAllBooks = createSelector(
  selectBooksState,
  (books): ReadonlyArray<Book> => books
);

export const selectReadBooks = createSelector(
  selectBooksState,
  books => books.filter(book => book.isRead),
);

export const selectUnreadBooks = createSelector(
  selectBooksState,
  books => books.filter(book => !book.isRead),
);

export const selectStats = createSelector(
  selectBooksState,
  books => {
    const read = books.filter(book => book.isRead).length;
    const total = books.length;
    return { read, total, unread: total - read };
  }
)
