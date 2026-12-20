import { Injectable, signal, computed } from '@angular/core';
import { Product, mockProducts, hasProductMatches } from './data/products';

@Injectable({ providedIn: 'root' })
export class ShopService {
  readonly products = mockProducts;
  readonly wishlist = signal<Product[]>(this.loadWishlist());
  readonly wishlistCount = computed(() => this.wishlist().length);
  readonly searchHistory = signal<string[]>(this.loadHistory());

  private loadWishlist(): Product[] {
    try { const value: unknown = JSON.parse(localStorage.getItem('mineshop-wishlist') ?? '[]'); return Array.isArray(value) ? value as Product[] : []; }
    catch { return []; }
  }
  private loadHistory(): string[] {
    try { const value: unknown = JSON.parse(localStorage.getItem('mineshop-search-history') ?? '[]'); return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string').slice(0, 5) : []; }
    catch { return []; }
  }
  isSaved(id: string): boolean { return this.wishlist().some(item => item.id === id); }
  toggleWishlist(product: Product): void {
    this.wishlist.update(items => items.some(item => item.id === product.id) ? items.filter(item => item.id !== product.id) : [...items, product]);
    localStorage.setItem('mineshop-wishlist', JSON.stringify(this.wishlist()));
  }
  clearWishlist(): void { this.wishlist.set([]); localStorage.removeItem('mineshop-wishlist'); }
  rememberSearch(query: string): void {
    const value = query.trim();
    if (value.length < 2 || ['и','в','на','the','a'].includes(value.toLowerCase()) || !hasProductMatches(value)) return;
    this.searchHistory.update(items => [value, ...items.filter(x => x.toLowerCase() !== value.toLowerCase())].slice(0, 5));
    localStorage.setItem('mineshop-search-history', JSON.stringify(this.searchHistory()));
  }
  removeSearch(value: string): void {
    this.searchHistory.update(items => items.filter(item => item !== value));
    localStorage.setItem('mineshop-search-history', JSON.stringify(this.searchHistory()));
  }
  clearSearchHistory(): void { this.searchHistory.set([]); localStorage.removeItem('mineshop-search-history'); }
}
