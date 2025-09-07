import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../core/services/auth.service';
import { BookingService, Booking } from '../core/services/booking.service';
import { TripService } from '../core/services/trip.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-container">
      <!-- Welcome Section -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1 class="welcome-title">Welcome back, {{ currentUser?.firstName || currentUser?.username }}!</h1>
          <p class="welcome-subtitle">Here's what's happening with your travels</p>
        </div>
        <div class="quick-actions">
          <a routerLink="/trips" class="action-button primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            Book New Trip
          </a>
          <a routerLink="/bookings" class="action-button secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L19.7071 9.70711C19.8946 9.89464 20 10.149 20 10.4142V19C20 20.1046 19.1046 21 18 21H17Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            View All Bookings
          </a>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="stats-section">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L19.7071 9.70711C19.8946 9.89464 20 10.149 20 10.4142V19C20 20.1046 19.1046 21 18 21H17Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-number">{{ totalBookings }}</div>
              <div class="stat-label">Total Bookings</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6312 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6312 13.6815 18 14.5717 18 15.5C18 16.4283 17.6312 17.3185 16.9749 17.9749C16.3185 18.6312 15.4283 19 14.5 19H6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-number">\${{ totalSpent.toFixed(2) }}</div>
              <div class="stat-label">Total Spent</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <polyline points="12,6 12,12 16,14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-number">{{ upcomingTrips }}</div>
              <div class="stat-label">Upcoming Trips</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Bookings Section -->
      <div class="recent-bookings-section">
        <div class="section-header">
          <h2>Recent Bookings</h2>
          <a routerLink="/bookings" class="view-all-link">View All</a>
        </div>
        
        <div class="bookings-list" *ngIf="recentBookings.length > 0; else noBookings">
          <div class="booking-card" *ngFor="let booking of recentBookings">
            <div class="booking-route">
              <div class="route-info">
                <span class="origin">{{ booking.trip.origin }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                </svg>
                <span class="destination">{{ booking.trip.destination }}</span>
              </div>
              <div class="booking-status" [class]="booking.status.toLowerCase()">
                {{ booking.status }}
              </div>
            </div>
            
            <div class="booking-details">
              <div class="detail-item">
                <span class="label">Date:</span>
                <span class="value">{{ formatDate(booking.trip.departureTime) }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Time:</span>
                <span class="value">{{ formatTime(booking.trip.departureTime) }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Seats:</span>
                <span class="value">{{ booking.seatsBooked.join(', ') }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Total:</span>
                <span class="value price">\${{ booking.totalPrice.toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <ng-template #noBookings>
          <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 20L3 17V4L9 7M9 20L15 17M9 20V7M15 17L21 20V7L15 4M15 17V4M9 7L15 4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
            <h3>No bookings yet</h3>
            <p>Start exploring our routes and book your first trip!</p>
            <a routerLink="/trips" class="action-button primary">Browse Trips</a>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly bookingService = inject(BookingService);
  private readonly tripService = inject(TripService);

  currentUser: User | null = null;
  recentBookings: Booking[] = [];
  totalBookings = 0;
  totalSpent = 0;
  upcomingTrips = 0;
  loading = false;
  error = '';

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.loadDashboardData();
      }
    });
  }

  private loadDashboardData(): void {
    this.loading = true;
    this.error = '';

    if (!this.currentUser?.userId) {
      this.error = 'User not found';
      this.loading = false;
      return;
    }

    // Load user bookings using getBookingsByUser method
    this.bookingService.getBookingsByUser(this.currentUser.userId, this.currentUser.userId).subscribe({
      next: (bookings: Booking[]) => {
        this.recentBookings = bookings.slice(0, 3); // Show only first 3
        this.totalBookings = bookings.length;
        this.totalSpent = bookings.reduce((sum: number, booking: Booking) => sum + booking.totalPrice, 0);
        
        // Count upcoming trips (bookings with departure time in the future)
        const now = new Date();
        this.upcomingTrips = bookings.filter((booking: Booking) => 
          new Date(booking.trip.departureTime) > now
        ).length;
        
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load dashboard data';
        this.loading = false;
        console.error('Dashboard error:', err);
      }
    });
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
      day: 'numeric',
      year: 'numeric'
    });
  }
}