import { Component, OnInit ,signal} from '@angular/core';
import { Project } from "./project/project";
import { AddProject } from './add-project/add-project';
import { IProject } from '../../../core/Model/Project';
import { ProjectService } from '../../../core/services/project.service';
@Component({
  selector: 'app-handle-projects',
  imports: [Project, AddProject],
  templateUrl: './handle-projects.html',
  styleUrl: './handle-projects.css',
})
export class HandleProjects implements OnInit {
  projects = signal<IProject[]>([]);
  showAddProject = signal(false);
  selectedProject = signal<IProject | null>(null);

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.projectService.getProjects().subscribe((data: any) => {
      this.projects.set(data);
    });
  }

  toggleAddProject(): void {
    this.showAddProject.set(!this.showAddProject());
  }

  onProjectAdded(newProject: Object): void {
    this.projects.update(projects => [...projects, newProject as IProject]);
    this.showAddProject.set(false);
  }
  onProjectDeleted(_id:string): void {
    this.projects.update(projects => projects.filter(project => project._id !== _id));
  }
  onProjectEdit(updatedProject: IProject): void {
    this.projects.update(projects => projects.map(project => project._id === updatedProject._id ? updatedProject : project));
  }

  onProjectView(project: IProject): void {
    this.selectedProject.set(project);
  }

  closeProjectView(): void {
    this.selectedProject.set(null);
  }
}
