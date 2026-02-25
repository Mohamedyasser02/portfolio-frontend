import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  private adminUrl = 'http://localhost:3000/admin/about';
  private aboutUrl = 'http://localhost:3000/about';

  constructor(private http: HttpClient) {}

  getAbout() {
    return this.http.get(this.aboutUrl);
  }

  updateAbout(newBio: string) {
    const token = localStorage.getItem('authToken');
    const headers = { 'Authorization': `Bearer ${token}` };
    return this.http.put(this.adminUrl, { bio: newBio }, { headers });
  }
}
