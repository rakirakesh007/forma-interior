import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SharedModule } from '../shared.module';

@Component({
  selector: 'app-contact',
  imports: [SharedModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  contactForm: FormGroup;

  loading = false;
  successMsg = '';
  errorMsg = '';

  // ✅ Create Web3Forms key using formaInterior18@gmail.com and paste here:
  private WEB3FORMS_KEY = '0b0a6b3f-fd46-45e2-b0aa-3afcbf2d8fc3';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      // Web3Forms required
      access_key: [this.WEB3FORMS_KEY],
      subject: ['New Consultation Request - Forma Interiors'],
      from_name: ['Forma Interiors Website'],
      botcheck: [''], // honeypot

      // your fields
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', Validators.email],
      city: ['', Validators.required],
      message: [''],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  async onSubmit(): Promise<void> {
    this.successMsg = '';
    this.errorMsg = '';

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // if bot filled honeypot, silently stop
    if (this.contactForm.value.botcheck) return;

    this.loading = true;

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.contactForm.value),
      });

      const data = await res.json();

      if (data.success) {
        this.successMsg = 'Thank you! Our design expert will reach out to you shortly.';
        this.contactForm.reset({
          access_key: this.WEB3FORMS_KEY,
          subject: 'New Consultation Request - Forma Interiors',
          from_name: 'Forma Interiors Website',
          botcheck: '',
        });
      } else {
        this.errorMsg = data.message || 'Something went wrong. Please try again.';
      }
    } catch {
      this.errorMsg = 'Network error. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}