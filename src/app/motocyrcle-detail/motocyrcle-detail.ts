import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdsService } from '../services/ads.services';

@Component({
  selector: 'app-motocyrcle-detail',
  imports: [CommonModule],
  templateUrl: './motocyrcle-detail.html',
  styleUrl: './motocyrcle-detail.css',
})

export class MotocyrcleDetail implements OnInit {
  moto: any = null;
  isLoading: boolean = true;
  currentImageIndex: number = 0;
  isLightboxOpen: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private adsService: AdsService
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    
    if (slug) {
      const id = parseInt(slug.split('-')[0], 10);
      
      this.adsService.getMotorcycleById(id).subscribe({
        next: (data) => {
          this.moto = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Η αγγελία δεν βρέθηκε', err);
          this.isLoading = false;
        }
      });
    }
  }

  getPrimaryImageUrl(images: any[]): string {
    if (!images || images.length === 0) return 'assets/placeholder-moto.jpg';
    const primaryImgObj = images.find(img => img.isPrimary === true) || images[0];
    const imagePath = primaryImgObj.imageUrl;
    if (!imagePath) return 'assets/placeholder-moto.jpg';
    if (imagePath.startsWith('http')) return imagePath;
    return `https://localhost:7098${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
  }
  
  nextImage(): void {
    if (this.moto && this.moto.images) {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.moto.images.length;
    }
  }

  prevImage(): void {
    if (this.moto && this.moto.images) {
      this.currentImageIndex = (this.currentImageIndex - 1 + this.moto.images.length) % this.moto.images.length;
    }
  }

  setMainImage(index: number): void {
    this.currentImageIndex = index;
  }

  getImageUrl(imageObj: any): string {
    if (!imageObj || !imageObj.imageUrl) return 'assets/placeholder-moto.jpg';
    if (imageObj.imageUrl.startsWith('http')) return imageObj.imageUrl;
    return `https://localhost:7098${imageObj.imageUrl.startsWith('/') ? '' : '/'}${imageObj.imageUrl}`;
  }

  openLightbox(): void {
    this.isLightboxOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.isLightboxOpen = false;
    document.body.style.overflow = 'auto';
  }
}