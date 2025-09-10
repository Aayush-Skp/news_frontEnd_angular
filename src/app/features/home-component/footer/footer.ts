import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-footer',
  imports: [FormsModule, CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear: number = new Date().getFullYear();

  socialLinks = [
    {
      name: 'Like us on Facebook',
      icon: 'facebook',
      url: 'https://facebook.com',
      color: '#3b5998',
    },
    {
      name: 'Follow us on Twitter',
      icon: 'twitter',
      url: 'https://twitter.com',
      color: '#1da1f2',
    },
    {
      name: 'Subscribe YouTube Channel',
      icon: 'youtube',
      url: 'https://youtube.com',
      color: '#ff0000',
    },
    {
      name: 'Follow us on Instagram',
      icon: 'instagram',
      url: 'https://instagram.com',
      color: '#e4405f',
    },
    {
      name: 'Follow us on TikTok',
      icon: 'tiktok',
      url: 'https://tiktok.com',
      color: '#000000',
    },
  ];

  navigationLinks = [
    { name: 'मुहुण्ड', url: '/muhund' },
    { name: 'बिजिनेस डर', url: '/business' },
    { name: 'शेयर बजार', url: '/share-market' },
    { name: 'सुत्रा नीति', url: '/sutra-niti' },
    { name: 'हामीबारे', url: '/about-us' },
    { name: 'सेतोपाटी नीति', url: '/setopati-policy' },
  ];

  editorTeam = [
    { name: 'आमित ढकाल', role: 'प्रधान सम्पादक' },
    { name: 'हामी टीम', role: 'सेतोपाटी टीम' },
  ];

  onSocialClick(link: any) {
    console.log(`Opening ${link.name}: ${link.url}`);
    window.open(link.url, '_blank');
  }

  onNavigationClick(link: any) {
    console.log(`Navigating to: ${link.name}`);
  }
}
