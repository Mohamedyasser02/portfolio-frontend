import { Component, Input } from '@angular/core';
import { IProject } from '../../../../core/Model/Project';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project',
  imports: [CommonModule],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
@Input() project!: IProject;

}
