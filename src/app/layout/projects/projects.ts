import { Component ,OnInit,signal} from '@angular/core';
import { IProject } from '../../../core/Model/Project';
import { ProjectService } from '../../../core/services/project.service';
import { Project } from "./project/project";

@Component({
  selector: 'app-projects',
  imports: [Project],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit{
  projects = signal<IProject[]>([]);
  constructor(private projectService: ProjectService) {}
  ngOnInit(): void {
    this.projectService.getProjects().subscribe((data: any) => {
      this.projects.set(data);
    });
  }

}
