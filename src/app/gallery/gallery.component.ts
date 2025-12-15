import { Component } from '@angular/core';
import { SharedModule } from '../shared.module';

type GalleryCategoryId = 'all' | 'living' | 'kitchen' | 'bedroom' | 'dining' | 'kids';

interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

interface GalleryItem {
  id: string;
  categoryId: GalleryCategoryId;
  title: string;
  location?: string;
  imageUrl: string;
}

@Component({
  selector: 'app-gallery',
  imports: [SharedModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  categories: GalleryCategory[] = [
    { id: 'all', label: 'All' },
    { id: 'living', label: 'Living Room' },
    { id: 'kitchen', label: 'Modular Kitchen' },
    { id: 'bedroom', label: 'Bedroom' },
    { id: 'dining', label: 'Dining Room' },
    { id: 'kids', label: 'Kids Room' },
  ];

  selectedCategory: GalleryCategoryId = 'all';

  items: GalleryItem[] = [
    // Living room
    {
      id: 'g-living-1',
      categoryId: 'living',
      title: 'Warm Contemporary Living Room',
      location: 'Bangalore',
      imageUrl: 'https://picsum.photos/seed/gallery-living-1/900/700',
    },
    {
      id: 'g-living-2',
      categoryId: 'living',
      title: 'Minimal Sofa & TV Wall',
      location: 'Hyderabad',
      imageUrl: 'https://picsum.photos/seed/gallery-living-2/900/700',
    },

    // Kitchen
    {
      id: 'g-kitchen-1',
      categoryId: 'kitchen',
      title: 'Parallel Modular Kitchen',
      location: 'Mumbai',
      imageUrl: 'https://picsum.photos/seed/gallery-kitchen-1/900/700',
    },
    {
      id: 'g-kitchen-2',
      categoryId: 'kitchen',
      title: 'U-Shaped Kitchen With Breakfast Counter',
      location: 'Pune',
      imageUrl: 'https://picsum.photos/seed/gallery-kitchen-2/900/700',
    },

    // Bedroom
    {
      id: 'g-bedroom-1',
      categoryId: 'bedroom',
      title: 'Master Bedroom With Walk-in Wardrobe',
      location: 'Chennai',
      imageUrl: 'https://picsum.photos/seed/gallery-bedroom-1/900/700',
    },
    {
      id: 'g-bedroom-2',
      categoryId: 'bedroom',
      title: 'Calm Neutral Bedroom',
      location: 'Kolkata',
      imageUrl: 'https://picsum.photos/seed/gallery-bedroom-2/900/700',
    },

    // Dining
    {
      id: 'g-dining-1',
      categoryId: 'dining',
      title: 'Wood & Glass Dining Set',
      location: 'Bangalore',
      imageUrl: 'https://picsum.photos/seed/gallery-dining-1/900/700',
    },

    // Kids
    {
      id: 'g-kids-1',
      categoryId: 'kids',
      title: 'Bunk Bed Kids Room',
      location: 'Noida',
      imageUrl: 'https://picsum.photos/seed/gallery-kids-1/900/700',
    },
  ];

  setCategory(id: GalleryCategoryId): void {
    this.selectedCategory = id;
  }

  filteredItems(): GalleryItem[] {
    if (this.selectedCategory === 'all') return this.items;
    return this.items.filter(i => i.categoryId === this.selectedCategory);
  }

  isSelected(id: GalleryCategoryId): boolean {
    return this.selectedCategory === id;
  }
}
