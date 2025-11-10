import { createReducer, on } from '@ngrx/store';
import { addBook, toggleRead, removeBook } from './books.actions';
import { Book } from '../../models/book.model'

export type BooksState = ReadonlyArray<Book>;

export const initialState: BooksState = [];

export const booksReducer = createReducer(
  initialState,
  on(addBook, (state, { book }) => {
    return [...state, book];
  }),
  on(toggleRead, (state, { id }) => {
    return state.map(book => (book.id === id ? { ...book, isRead: !book.isRead } : book));
  }),
  on(removeBook, (state, { id }) => {
    return state.filter(book => book.id !== id);
  })
);
