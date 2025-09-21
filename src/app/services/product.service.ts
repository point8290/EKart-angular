import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, map, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private dataUrl = 'assets/data/products.json';

  constructor(private http: HttpClient) {}

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }

  getProductItemBySku(sku: string): Observable<any> {
    return this.http.get<any[]>(this.dataUrl).pipe(
      map((products) => {
        if (!Array.isArray(products)) {
          throw new Error('Invalid data format');
        }

        // Try exact match first
        let product = products.find(
          (p) =>
            p.sku.toLowerCase() === sku.toLowerCase() ||
            p.sku.toLowerCase().includes(sku.toLowerCase())
        );

        if (!product) {
          throw new Error(
            `Product "${sku}" not found. Available products are: ${products
              .map((p) => p.name)
              .join(', ')}`
          );
        }

        return product;
      }),
      catchError(this.handleError)
    );
  }
}
