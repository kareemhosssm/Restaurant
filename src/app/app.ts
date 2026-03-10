import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Flowbite } from './services/flowbite/flowbite';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private flowbite: Flowbite) {}
   ngOnInit(): void {
    this.flowbite.loadFlowbite((flowbite) => {
      
    });
  }
}
