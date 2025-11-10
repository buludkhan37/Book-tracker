import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { FormsModule } from '@angular/forms';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { booksReducer } from './store/books/books.reducer';
import { localStorageSync } from 'ngrx-store-localstorage';

export function localStorageSyncReducer(reducer: any) {
  return localStorageSync({
    keys: ['books'],   // какие ключи состояния сохраняем
    rehydrate: true,   // восстанавливаем состояние при запуске приложения
  })(reducer);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(FormsModule),
    provideStore({ books: booksReducer }, { metaReducers: [localStorageSyncReducer] }),
    provideStoreDevtools({ maxAge: 25 }),
  ]
};
