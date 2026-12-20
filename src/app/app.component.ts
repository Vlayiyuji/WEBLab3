import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ShopService } from './shop.service';
import { mockProducts } from './data/products';

@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,RouterLink,RouterLinkActive,RouterOutlet],template:`
<header class="site-header"><div class="header-inner">
<a routerLink="/" class="brand"><span class="brand-mark">◆</span><span>MINESHOP</span></a>
<nav class="desktop-nav"><a routerLink="/" routerLinkActive="router-link-active" [routerLinkActiveOptions]="{exact:true}">Главная</a><a routerLink="/catalog" routerLinkActive="router-link-active">Каталог</a><a routerLink="/about" routerLinkActive="router-link-active">О нас</a></nav>
<div class="search-wrap"><form class="search-form" (ngSubmit)="search()"><span>⌕</span><input name="q" [(ngModel)]="query" (input)="showSuggestions.set(true)" (focus)="showSuggestions.set(true)" placeholder="Поиск товаров..." autocomplete="off"><button type="button" *ngIf="query" (click)="query='';showSuggestions.set(false)">×</button></form>
@if(showSuggestions() && query.trim().length>=2){<div class="suggestions">@for(p of suggestions();track p.id){<button type="button" (click)="openProduct(p.id)"><span>{{p.title}}</span><small>{{p.price}} ₽</small></button>}@if(!suggestions().length){<p class="history-title">Ничего не найдено</p>}</div>}
@if(showSuggestions() && !query.trim()){<div class="suggestions">@if(shop.searchHistory().length){<p class="history-title">Недавние запросы</p>@for(h of shop.searchHistory();track h){<div class="history-row"><button type="button" (click)="query=h;search()">{{h}}</button><button type="button" (click)="shop.removeSearch(h)">×</button></div>}<button type="button" class="clear-history" (click)="shop.clearSearchHistory()">Очистить историю</button>}</div>}
</div>
<a routerLink="/wishlist" class="wishlist-link" aria-label="Избранное">♡<span class="count" *ngIf="shop.wishlistCount()">{{shop.wishlistCount()}}</span></a>
</div></header>
<main class="pb-20 md:pb-0"><router-outlet /></main>
<footer class="site-footer"><div><h3>MineShop</h3><p>Магазин блоков и предметов Minecraft.</p></div><div><h4>Навигация</h4><a routerLink="/catalog">Каталог</a><a routerLink="/about">О нас</a></div><div><h4>Информация</h4><p>Демонстрационный проект без серверной части.</p><p>Все данные каталога локальные.</p></div></footer>
<nav class="bottom-nav"><a routerLink="/"><span>⌂</span>Главная</a><a routerLink="/catalog"><span>▦</span>Каталог</a><a routerLink="/wishlist"><span>♡</span>Избранное</a><a routerLink="/about"><span>ⓘ</span>О нас</a></nav>
<button *ngIf="showTop()" class="to-top" (click)="top()" aria-label="Наверх">↑</button>
<button class="chat-launch" (click)="chatOpen.set(true)" aria-label="Открыть чат">?</button>
@if(chatOpen()){<div class="chat-overlay" (click)="chatOpen.set(false)"><section class="chat-window" (click)="$event.stopPropagation()"><header><strong>Помощник MineShop</strong><button (click)="chatOpen.set(false)">×</button></header><div class="chat-messages">@for(m of messages();track $index){<p [class]="m.from">{{m.text}}</p>}</div><form (ngSubmit)="sendChat()"><input name="chat" [(ngModel)]="chatInput" placeholder="Ваш вопрос..."><button aria-label="Отправить">➤</button></form></section></div>}
`})
export class AppComponent {
 readonly shop=inject(ShopService); private router=inject(Router);
 query=''; readonly showSuggestions=signal(false); readonly chatOpen=signal(false); chatInput='';
 readonly showTop=signal(false);
 readonly suggestions=()=>mockProducts.filter(p=>[p.title,p.description,p.category].some(x=>x.toLowerCase().includes(this.query.trim().toLowerCase()))).slice(0,5);
 readonly messages=signal([{from:'bot',text:'Здравствуйте! Я могу подсказать информацию о доставке, оплате, возврате и контактах магазина.'}]);
 @HostListener('window:scroll') onScroll():void{this.showTop.set(window.scrollY>300);}
 search():void{const q=this.query.trim();if(!q)return;this.shop.rememberSearch(q);this.showSuggestions.set(false);this.router.navigate(['/catalog'],{queryParams:{q}});}
 openProduct(id:string):void{this.showSuggestions.set(false);this.router.navigate(['/product',id]);}
 closeSuggestions():void{this.showSuggestions.set(false);}
 top():void{window.scrollTo({top:0,behavior:'smooth'});}
 sendChat():void{const value=this.chatInput.trim();if(!value)return;this.messages.update(ms=>[...ms,{from:'user',text:value}]);const rules:[RegExp,string][]=[[/доставк/iu,'Это демонстрационный проект: реальная доставка не выполняется.'],[/оплат/iu,'Платёжная система не подключена. Оформление заказа только проверяет заполнение формы.'],[/возврат/iu,'Поскольку реальные покупки не выполняются, возвраты недоступны.'],[/контакт/iu,'Это учебный демонстрационный магазин без службы поддержки.']];this.messages.update(ms=>[...ms,{from:'bot',text:rules.find(([r])=>r.test(value))?.[1]??'Уточните вопрос по темам: доставка, оплата, возврат или контакты.'}]);this.chatInput='';}
}
