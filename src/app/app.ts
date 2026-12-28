import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BlockComponent } from './block-component/block-component';

@Component({
  imports: [RouterOutlet, BlockComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular-Challenge-2');
}
