import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { NewsFeed } from './news-feed/news-feed';
import { AdvertisementComponent } from '../advertisement-component/advertisement-component';

@Component({
  standalone: true,
  selector: 'app-home-component',
  imports: [Navbar, Footer, NewsFeed, AdvertisementComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {}
