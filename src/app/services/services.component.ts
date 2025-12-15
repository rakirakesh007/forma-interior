import { Component } from '@angular/core';
import { SharedModule } from '../shared.module';

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  imports: [SharedModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services: ServiceItem[] = [
    { icon: 'kitchen', title: 'MODULAR KITCHEN', description: 'Custom modular kitchen design and execution.' },
    { icon: 'inventory_2', title: 'WARDROBE', description: 'Wardrobes with smart storage and premium finishes.' },
    { icon: 'bed', title: 'CONTEMPORARY BEDROOM', description: 'Modern bedroom interiors with comfort and style.' },
    { icon: 'weekend', title: 'CUSTOM LIVING SPACE', description: 'Living room design tailored to your lifestyle.' },
    { icon: 'home', title: 'HOME DESIGN', description: 'Complete home interior planning and design solutions.' },
    { icon: 'light', title: 'POP WORK LIGHTING', description: 'False ceiling (POP) and lighting design & installation.' },
    { icon: 'handyman', title: 'TURNKEY PROJECTS', description: 'End-to-end interior execution from start to finish.' },
    { icon: 'view_quilt', title: 'EXCLUSIVE ACRYLIC AND PU SHUTTERS', description: 'Premium acrylic/PU shutters for kitchens and wardrobes.' },
    { icon: 'design_services', title: 'INTERIOR DESIGN WORKS', description: 'Full interior design services for all spaces.' },
    { icon: 'desk', title: 'WORK STATIONS', description: 'Ergonomic workstations and study/office setups.' },
    { icon: 'grid_on', title: 'LAYING DESIGNERS TILES AND MARBLES', description: 'Designer tile and marble laying with precision.' },
    { icon: 'wallpaper', title: 'WALLPAPERS', description: 'Wallpaper selection and professional installation.' },
    { icon: 'verified', title: 'ALL PREMIUM SHUTTERS ARE AVAILABLE', description: 'Multiple premium shutter ranges available on request.' },
    { icon: 'layers', title: 'POLYMER SHUTTERS', description: 'Durable polymer shutters for long-lasting performance.' },
    { icon: 'diamond', title: 'CRYSTAL ACRYLIC SHUTTERS', description: 'High-gloss crystal acrylic shutter options.' },
    { icon: 'texture', title: 'CRYSTAL MATTE FINISH SHUTTERS', description: 'Matte crystal finish shutters for a modern look.' },
    { icon: 'window', title: 'LACQUER GLASS SHUTTERS', description: 'Elegant lacquer glass shutters with premium finish.' },
    { icon: 'forest', title: 'NATURAL VENEER SHUTTERS', description: 'Natural veneer shutters with rich wood textures.' },
  ];
}
