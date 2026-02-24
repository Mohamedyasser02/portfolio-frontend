import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Form } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private projectUrl = 'http://localhost:3000/projects';
  private adminProjectUrl = 'http://localhost:3000/admin/project';

  constructor(private http: HttpClient) {}

  getProjects() {
    return this.http.get(this.projectUrl);
  }

  addProject(project:FormData) {
    const token = localStorage.getItem('authToken');
    return this.http.post(this.adminProjectUrl, project, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  deleteProject(projectId: string) {
    const token = localStorage.getItem('authToken');
    return this.http.delete(`${this.adminProjectUrl}/${projectId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  updateProject(projectId: string, project: FormData) {
    const token = localStorage.getItem('authToken');
    return this.http.put(`${this.adminProjectUrl}/${projectId}`, project, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}