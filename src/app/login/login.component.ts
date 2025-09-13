import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html', 
  styleUrls: ['./login.component.css'],
  standalone: true, 
  imports: [CommonModule]
})
export class LoginComponent implements OnInit {
  barCount =52;

  constructor() {}

  ngOnInit(): void {}
}