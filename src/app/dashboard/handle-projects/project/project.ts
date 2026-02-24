import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProject } from '../../../../core/Model/Project';
import { ProjectService } from '../../../../core/services/project.service';
import { EditProject } from './edit-project/edit-project';

@Component({
  selector: 'app-project',
  imports: [EditProject],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  constructor(private projectService : ProjectService){}
  @Input({
    required: true,
  }) project!:IProject ;
  @Output() delete = new EventEmitter<string>();
  @Output() view = new EventEmitter<IProject>();
  @Output() edit = new EventEmitter<IProject>();
  isEditing = false;

  onDelete(): void {
    this.projectService.deleteProject(this.project._id).subscribe(() => {
      console.log('Project deleted successfully');
    }, (error) => {      console.error('Error deleting project', error);
    });
    this.delete.emit(this.project._id);
  }

  onView(): void {
    this.view.emit(this.project);
  }

  onEdit(): void {
    this.isEditing = !this.isEditing;
  }

  onProjectUpdated(updatedProject: IProject): void {
    this.project = updatedProject;
    this.isEditing = false;
    this.edit.emit(updatedProject);
  }
}
