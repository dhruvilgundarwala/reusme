import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  standalone: false,
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  dashboardData: string = 'Loading dashboard content...';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('http://localhost:5000/api/dashboard').subscribe({
      next: (res) => {
        this.dashboardData = res.message;
      },
      error: (err) => {
        this.dashboardData = 'Error loading protected data.';
      }
    });
  }
}
