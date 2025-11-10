import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {BookFormComponent} from './components/book-form/book-form.component';
import {BookListComponent} from './components/book-list/book-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BookFormComponent, BookListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'book-tracker';
}
