import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdsService } from '../services/ads.services';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-bikes',
  imports: [CommonModule,RouterModule],
  templateUrl: './bikes.html',
  styleUrl: './bikes.css',
})
export class Bikes implements OnInit {
    motorcycleAds: any[] = [];
    isLoading: boolean = true;

    constructor(private adsService: AdsService) {}

    ngOnInit(): void {
    this.adsService.getMotorcycleAds().subscribe({
      next: (data) => {
        this.motorcycleAds = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Σφάλμα κατά τη φόρτωση των αγγελιών', err);
        this.isLoading = false;
      }
    });
  }

  getPrimaryImageUrl(images: any[]): string {
    if (!images || images.length === 0) {
      return 'assets/placeholder-moto.jpg';
    }

    const primaryImgObj = images.find(img => img.isPrimary === true) || images[0];
    const imagePath = primaryImgObj.imageUrl;

    if (!imagePath) {
      return 'assets/placeholder-moto.jpg';
    }

    if (imagePath.startsWith('http')) {
      return imagePath;
    }

    const baseUrl = 'https://localhost:7098';
    const prefix = imagePath.startsWith('/') ? '' : '/'; 
    
    return `${baseUrl}${prefix}${imagePath}`;
  }

  createSlug(id: number, title: string): string {
    if (!title) return `${id}`;

    const formattedTitle = title
      .toLowerCase() // Μικρά γράμματα
      .replace(/[^a-z0-9α-ωάέήίόύώ\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    return `${id}-${formattedTitle}`;
  }
}
