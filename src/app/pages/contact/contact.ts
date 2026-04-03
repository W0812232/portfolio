import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  isSending = false;
  successMessage = '';
  errorMessage = '';

  sendEmail(event: Event) {
    event.preventDefault();

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    const form = event.target as HTMLFormElement;

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    emailjs.sendForm(
      'service_g7pg3zk',
      'template_9tiiial',
      form,
      {
        publicKey: 'UjtXPcrisAFxf_FsE',
      }
    )
    .then(() => {
      console.log('success reached');
      this.isSending = false;
      this.successMessage = 'Message sent successfully. Looking forward to hearing from you!';
      form.reset();
      
    })
    .catch((error) => {
      this.isSending = false;
      this.errorMessage = 'Something went wrong. Please try again.';
      console.error('EmailJS error:', error);
    });
  }
}