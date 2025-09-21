import { Pipe, PipeTransform } from '@angular/core';
import { ProductVariant } from '../interfaces/product-interface';

@Pipe({
  name: 'filterByType',
})
export class FilterByTypePipe implements PipeTransform {
  transform(variants: ProductVariant[], type: string): ProductVariant[] {
    if (!variants || !type) return [];
    return variants.filter((variant) => variant.type === type);
  }
}
