import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Character, SwapiResponse } from '../models/swapi.models';

@Injectable({
  providedIn: 'root'
})
export class StarWarsService {
  private apiUrl = 'https://swapi.dev/api/people/'; // SWAPI People endpoint

  constructor(private http: HttpClient) { }

  /**
   * Fetches a list of Star Wars characters.
   * @returns An Observable of the SwapiResponse containing an array of Characters.
   */
  getCharacters(): Observable<SwapiResponse<Character>> {
    return this.http.get<SwapiResponse<Character>>(this.apiUrl)
      .pipe(
        // Best practice: Handle errors in the service layer
        catchError((error) => {
          console.error('Error fetching Star Wars characters:', error);
          // Re-throw the error as a user-friendly Observable error
          throw 'Failed to load characters. Please try again.';
        })
      );
  }
}
