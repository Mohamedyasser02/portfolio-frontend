import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMenuOpen = false;
  darkMode = false;

  ngOnInit(): void {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark') {
        this.enableDark();
      } else if (stored === 'light') {
        this.disableDark();
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        this.enableDark();
      }
    } catch (e) {
      // ignore storage errors
    }
  }

  toggleMobileMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMenuOpen = false;
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
    if (this.darkMode) {
      this.enableDark();
    } else {
      this.disableDark();
    }
    try {
      localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
    } catch (e) {
      // ignore
    }
  }

  private enableDark(): void {
    try {
      document.documentElement.setAttribute('data-theme', 'dark');
    } catch (e) {
      // ignore
    }
    this.darkMode = true;
  }

  private disableDark(): void {
    try {
      document.documentElement.setAttribute('data-theme', 'light');
    } catch (e) {
      // ignore
    }
    this.darkMode = false;
  }
}
