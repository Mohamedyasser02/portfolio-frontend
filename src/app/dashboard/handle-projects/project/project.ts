import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { IProject } from '../../../../core/Model/Project';
import { ProjectService } from '../../../../core/services/project.service';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  constructor(private projectService : ProjectService){}
  @Input({
    required: true,
  }) project!:IProject ;
  @Output() delete = new EventEmitter<string>();

  onDelete(): void {
    this.projectService.deleteProject(this.project._id).subscribe(() => {
      console.log('Project deleted successfully');
    }, (error) => {      console.error('Error deleting project', error);
    });
    this.delete.emit(this.project._id);
  }

}
