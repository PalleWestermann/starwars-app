import { Component, OnInit } from '@angular/core';
import { StarWarsService } from './services/star-wars.service';
import { Character } from './models/swapi.models';
import { CommonModule } from '@angular/common';
// Optional: import Subscription if you manage it manually

@Component({
  selector: 'app-root',
  imports:[CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  characters: Character[] = [];
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(private starWarsService: StarWarsService) { }

  ngOnInit(): void {
    this.fetchCharacters();
  }

  fetchCharacters(): void {
    this.isLoading = true;
    this.errorMessage = null;

    // 1. Subscribe to the Observable returned by the service
    this.starWarsService.getCharacters().subscribe({
      // 2. The 'next' handler receives the successful data
      next: (response) => {
        this.characters = response.results;
        this.isLoading = false;
      },
      // 3. The 'error' handler catches errors re-thrown by the service
      error: (err) => {
        this.errorMessage = err;
        this.isLoading = false;
        this.characters = []; // Clear data on error
      },
      // 4. The 'complete' handler runs when the Observable completes (successful API call)
      complete: () => {
        console.log('Star Wars character fetch complete.');
      }
    });
  }
}



