import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../core/services/auth.service';
import { TripService } from '../core/services/trip.service';

export interface Trip {
  tripId: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  busNumber: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">Travel Comfortably with BusBooking</h1>
          <p class="hero-subtitle">
            Discover the easiest way to book bus tickets across the country. 
            Safe, reliable, and affordable travel for everyone.
          </p>
          
          <!-- Quick Search Form -->
          <div class="search-form">
            <div class="search-inputs">
              <div class="input-group">
                <label>From</label>
                <input 
                  type="text" 
                  [(ngModel)]="searchOrigin"
                  placeholder="Enter departure city"
                  class="search-input"
                >
              </div>
              <div class="input-group">
                <label>To</label>
                <input 
                  type="text" 
                  [(ngModel)]="searchDestination"
                  placeholder="Enter destination city"
                  class="search-input"
                >
              </div>
              <div class="input-group">
                <label>Date</label>
                <input 
                  type="date" 
                  [(ngModel)]="searchDate"
                  class="search-input"
                >
              </div>
            </div>
            <button 
              (click)="searchTrips()" 
              class="search-button"
              [disabled]="!searchOrigin || !searchDestination"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
                <path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2"/>
              </svg>
              Search Trips
            </button>
          </div>
        </div>
        
        <div class="hero-image">
          <div class="hero-illustration">
            <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Bus illustration -->
              <rect x="80" y="120" width="240" height="80" rx="12" fill="#667eea"/>
              <rect x="90" y="130" width="220" height="60" rx="8" fill="#5a67d8"/>
              <!-- Windows -->
              <rect x="100" y="140" width="30" height="25" rx="4" fill="#e2e8f0"/>
              <rect x="140" y="140" width="30" height="25" rx="4" fill="#e2e8f0"/>
              <rect x="180" y="140" width="30" height="25" rx="4" fill="#e2e8f0"/>
              <rect x="220" y="140" width="30" height="25" rx="4" fill="#e2e8f0"/>
              <rect x="260" y="140" width="30" height="25" rx="4" fill="#e2e8f0"/>
              <!-- Wheels -->
              <circle cx="120" cy="210" r="20" fill="#2d3748"/>
              <circle cx="280" cy="210" r="20" fill="#2d3748"/>
              <circle cx="120" cy="210" r="12" fill="#4a5568"/>
              <circle cx="280" cy="210" r="12" fill="#4a5568"/>
              <!-- Road -->
              <rect x="0" y="230" width="400" height="40" fill="#718096"/>
              <rect x="20" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
              <rect x="80" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
              <rect x="140" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
              <rect x="200" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
              <rect x="260" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
              <rect x="320" y="245" width="40" height="4" rx="2" fill="#f7fafc"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section">
        <div class="section-header">
          <h2>Why Choose BusBooking?</h2>
          <p>We make travel simple, safe, and affordable</p>
        </div>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Easy Booking</h3>
            <p>Book your tickets in just a few clicks with our intuitive platform</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                <path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.2569 9.77251 19.9859C9.5799 19.7148 9.31074 19.5051 9 19.38C8.69838 19.2469 8.36381 19.2072 8.03941 19.266C7.71502 19.3248 7.41568 19.4795 7.18 19.71L7.12 19.77C6.93425 19.956 6.71368 20.1035 6.47088 20.2041C6.22808 20.3048 5.96783 20.3566 5.705 20.3566C5.44217 20.3566 5.18192 20.3048 4.93912 20.2041C4.69632 20.1035 4.47575 19.956 4.29 19.77C4.10405 19.5843 3.95653 19.3637 3.85588 19.1209C3.75523 18.8781 3.70343 18.6178 3.70343 18.355C3.70343 18.0922 3.75523 17.8319 3.85588 17.5891C3.95653 17.3463 4.10405 17.1257 4.29 16.94L4.35 16.88C4.58054 16.6443 4.73519 16.345 4.794 16.0206C4.85282 15.6962 4.81312 15.3616 4.68 15.06C4.55324 14.7642 4.34276 14.512 4.07447 14.3343C3.80618 14.1566 3.49179 14.0613 3.17 14.06H3C2.46957 14.06 1.96086 13.8493 1.58579 13.4742C1.21071 13.0991 1 12.5904 1 12.06C1 11.5296 1.21071 11.0209 1.58579 10.6458C1.96086 10.2707 2.46957 10.06 3 10.06H3.09C3.42099 10.0523 3.743 9.94512 4.01414 9.75251C4.28528 9.5599 4.49493 9.29074 4.62 8.98C4.75312 8.67838 4.79282 8.34381 4.734 8.01941C4.67519 7.69502 4.52054 7.39568 4.29 7.16L4.23 7.1C4.04405 6.91425 3.89653 6.69368 3.79588 6.45088C3.69523 6.20808 3.64343 5.94783 3.64343 5.685C3.64343 5.42217 3.69523 5.16192 3.79588 4.91912C3.89653 4.67632 4.04405 4.45575 4.23 4.27C4.41575 4.08405 4.63632 3.93653 4.87912 3.83588C5.12192 3.73523 5.38217 3.68343 5.645 3.68343C5.90783 3.68343 6.16808 3.73523 6.41088 3.83588C6.65368 3.93653 6.87425 4.08405 7.06 4.27L7.12 4.33C7.35568 4.56054 7.65502 4.71519 7.97941 4.774C8.30381 4.83282 8.63838 4.79312 8.94 4.66H9C9.29577 4.53324 9.54802 4.32276 9.72569 4.05447C9.90337 3.78618 9.99872 3.47179 10 3.15V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Reliable Service</h3>
            <p>Count on us for punctual departures and comfortable rides</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6312 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6312 13.6815 18 14.5717 18 15.5C18 16.4283 17.6312 17.3185 16.9749 17.9749C16.3185 18.6312 15.4283 19 14.5 19H6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Best Prices</h3>
            <p>Enjoy competitive rates and special discounts for frequent travelers</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11H15M9 15H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L19.7071 9.70711C19.8946 9.89464 20 10.149 20 10.4142V19C20 20.1046 19.1046 21 18 21H17Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Digital Tickets</h3>
            <p>No more paper tickets - manage everything from your phone</p>
          </div>
        </div>
      </div>

      <!-- Popular Routes Section -->
      <div class="routes-section" *ngIf="popularTrips.length > 0">
        <div class="section-header">
          <h2>Popular Routes</h2>
          <p>Discover the most traveled destinations</p>
        </div>
        
        <div class="routes-grid">
          <div class="route-card" *ngFor="let trip of popularTrips" (click)="viewTrip(trip)">
            <div class="route-header">
              <div class="route-info">
                <span class="origin">{{ trip.origin }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                </svg>
                <span class="destination">{{ trip.destination }}</span>
              </div>
              <div class="price">from \${{ trip.price }}</div>
            </div>
            <div class="route-details">
              <div class="detail">
                <span class="label">Duration:</span>
                <span class="value">{{ getDuration(trip.departureTime, trip.arrivalTime) }}</span>
              </div>
              <div class="detail">
                <span class="label">Available seats:</span>
                <span class="value">{{ trip.availableSeats }} seats</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="routes-cta">
          <a routerLink="/trips" class="cta-button">View All Routes</a>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="cta-section">
        <div class="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of satisfied travelers who choose BusBooking for their trips</p>
          <div class="cta-buttons">
            <a routerLink="/register" class="cta-button primary">Create Account</a>
            <a routerLink="/trips" class="cta-button secondary">Browse Trips</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly tripService = inject(TripService);
  private readonly router = inject(Router);

  currentUser: User | null = null;
  popularTrips: Trip[] = [];
  searchOrigin = '';
  searchDestination = '';
  searchDate = '';
  loading = false;
  error = '';

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      // If user is logged in, redirect to dashboard
      if (user) {
        this.router.navigate(['/dashboard']);
      }
    });

    this.loadPopularTrips();
    this.setDefaultDate();
  }

  private loadPopularTrips(): void {
    this.tripService.getAllTrips().subscribe({
      next: (trips: Trip[]) => {
        // Show first 4 trips as popular routes
        this.popularTrips = trips.slice(0, 4);
      },
      error: (err: any) => {
        console.error('Error loading popular trips:', err);
      }
    });
  }

  private setDefaultDate(): void {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.searchDate = tomorrow.toISOString().split('T')[0];
  }

  searchTrips(): void {
    if (!this.searchOrigin || !this.searchDestination) {
      return;
    }

    // Navigate to trips page with search parameters
    this.router.navigate(['/trips'], {
      queryParams: {
        origin: this.searchOrigin,
        destination: this.searchDestination,
        date: this.searchDate
      }
    });
  }

  viewTrip(trip: Trip): void {
    this.router.navigate(['/trips', trip.tripId]);
  }

  formatTime(dateTimeString: string): string {
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  formatDate(dateTimeString: string): string {
    const date = new Date(dateTimeString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  getDuration(departureTime: string, arrivalTime: string): string {
    const departure = new Date(departureTime);
    const arrival = new Date(arrivalTime);
    const diffMs = arrival.getTime() - departure.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return diffHours > 0 ? `${diffHours}h ${diffMinutes}m` : `${diffMinutes}m`;
  }
}