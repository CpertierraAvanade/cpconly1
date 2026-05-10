import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import type { ApiStatus } from './services/api-status.service';
import { ApiStatusService } from './services/api-status.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  private readonly apiStatusService = inject(ApiStatusService);

  title = 'Definitivo';
  apiStatus: ApiStatus | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadStatus();
  }

  loadStatus(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.apiStatusService.getStatus().subscribe({
      next: (response) => {
        this.apiStatus = response;
        this.isLoading = false;
      },
      error: () => {
        this.apiStatus = null;
        this.errorMessage = 'No se ha podido conectar con la API de .NET 8.';
        this.isLoading = false;
      }
    });
  }
}
