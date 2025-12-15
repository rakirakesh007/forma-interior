import { Component } from '@angular/core';
import { SharedModule } from '../shared.module';

interface Highlight {
  icon: string;
  title: string;
  subtitle: string;
}

type Step = {
  title: string;      // big heading
  label: string;      // small label (same as image)
  desc: string;       // same text as image
  icon: string;       // mat-icon
  tone: 'green' | 'blue' | 'orange' | 'red' | 'purple' | 'cyan';
};

@Component({
  selector: 'app-about',
  imports: [SharedModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  steps: Step[] = [
    {
      title: 'BRIEF',
      label: 'DESIGN BRIEF:',
      desc:
        'During this stage an interview will be conducted with the client to get an understanding of what is required for the project.',
      icon: 'description',
      tone: 'green',
    },
    {
      title: 'RESEARCH',
      label: 'RESEARCH:',
      desc:
        'Research for design based on information provided by the client. looking at industrt leaders, there successes and failures  understand what works',
      icon: 'travel_explore',
      tone: 'blue',
    },
    {
      title: 'SKETCHING',
      label: 'SKETCHING',
      desc:
        'Begin sketches based on client needs as wel as subsequent research or the industry, and succesful pieces seen in it.',
      icon: 'draw',
      tone: 'orange',
    },
    {
      title: 'CONCEPTS PRESENTATION',
      label: 'CONCEPT',
      desc:
        "Presentation of sketches, clent will give critiques on what they do and don't like",
      icon: 'slideshow',
      tone: 'red',
    },
    {
      title: 'REVISIONS',
      label: 'Revision',
      desc:
        'changes to the designs requested by the clent done now. client will have picked a final direction and this will be the late stage of the design',
      icon: 'edit_note',
      tone: 'purple',
    },
    {
      title: 'FINAL PRESENTATION AND DELIVERY',
      label: 'Final delivery',
      desc:
        'The final stage where appropriate files are delivered to the cient. there may be a few stages of revision and concept presentation eading up to this stage.',
      icon: 'task_alt',
      tone: 'cyan',
    },
  ];
  highlights: Highlight[] = [
    {
      icon: 'verified',
      title: '10-Year Warranty',
      subtitle: 'Enjoy peace of mind with our 10-year warranty on craftsmanship and materials.',
    },
    {
      icon: 'schedule',
      title: '30-Day Delivery Promise',
      subtitle: 'We guarantee a 30-day delivery timeline—beautiful interiors, right on schedule.',
    },
    {
      icon: 'payments',
      title: 'No-Cost EMI Options',
      subtitle: 'Transform your home now with easy, no-cost EMI options.',
    },
  ];
}
