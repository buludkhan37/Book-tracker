import {Component, inject, OnInit} from '@angular/core';
import { Store } from '@ngrx/store';
import {ReactiveFormsModule, FormGroup, FormBuilder, Validators} from '@angular/forms';
import {Book} from '../../models/book.model';
import {addBook} from '../../store/books/books.actions';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss'
})
export class BookFormComponent implements OnInit {
  form!: FormGroup;

  #store = inject(Store);
  #fb = inject(FormBuilder);

  ngOnInit() {
    this.form = this.#fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
    });
  }

  add(): void {
    if (this.form.invalid) return;

    const { title, author } = this.form.value;
    const newBook: Book = {
      id: Date.now().toString().slice(0, 10),
      title: title.trim(),
      author: author.trim(),
      isRead: false
    };

    this.#store.dispatch(addBook({ book: newBook }));
    this.form.reset();
  }
}
