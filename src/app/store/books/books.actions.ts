import { createAction, props } from '@ngrx/store';
import { Book } from '../../models/book.model'

export const addBook = createAction(
  '[Books] Add Book',
  props<{ book: Book }>()
);

export const toggleRead = createAction(
  '[Books] Toggle Read',
  props<{ id: string }>()
);

export const removeBook = createAction(
  '[Books] Remove Book',
  props<{ id: string }>()
);
