// src/app/recipe.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Recipe {
  private apiKey = 'a0dbad7b2a53422cbaa21569299808a4'; //Ici j'ai mis ma clés API perso
  private baseUrl = 'https://api.spoonacular.com/';

  constructor(private http: HttpClient) { }

  /**
   * Exemple pour rechercher des recettes
   * @param query Terme de recherche (ex: 'pâtes')
   */
  searchRecipes(query: string): Observable<any> {
    const endpoint = `${this.baseUrl}recipes/complexSearch`;

    // Construire les paramètres de requête, incluant la clé API
    let params = new HttpParams();
    params = params.append('apiKey', this.apiKey);
    params = params.append('query', query);
    params = params.append('number', '10'); // Limiter à 10 résultats pour l'exemple

    return this.http.get(endpoint, { params });
  }

  // Vous ajouterez ici d'autres méthodes (ex: getRecipeDetails, filterRecipes, etc.)
}
