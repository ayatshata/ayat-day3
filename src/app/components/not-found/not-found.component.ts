import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-not-found',
  imports: [CommonModule],
  template: `<div class="text-center mt-5 text-red-500 text-2xl"> !!! Page Not Found</div>`
})
export class NotFoundComponent {}
