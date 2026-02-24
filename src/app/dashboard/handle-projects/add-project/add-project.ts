import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../../core/services/project.service';
import { IProject } from '../../../../core/Model/Project';

export interface ProjectFormData {
  name: string;
  description: string;
  technologies: string;
  link: string;
  github: string;
  image: string;
}

@Component({
  selector: 'app-add-project',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-project.html',
  styleUrl: './add-project.css',
})
export class AddProject implements OnInit {
  @Output() projectAdded = new EventEmitter<Object>();
  @Output() close = new EventEmitter<void>();

  submitted = false;
  constructor(private projectService: ProjectService) {}
  projectForm!: FormGroup;
  ngOnInit(): void {
      this.projectForm = new FormGroup({
      title: new FormControl( '', [Validators.required, Validators.minLength(3)]),
      description: new FormControl( '', [Validators.required, Validators.minLength(10)]),
      technologies: new FormControl( '', Validators.required),
      link: new FormControl( '', Validators.pattern(/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$|^$/)),
      github: new FormControl( '', Validators.pattern(/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$|^$/)),
      img: new FormControl( null, Validators.required),
    });
  }

 

  

  onSubmit(): void {
    this.submitted = true;

    if (this.projectForm.valid) {
      const formValue = this.projectForm;
      let newProject = new FormData();
      newProject.append('title', formValue.get('title')!.value+'');
      newProject.append('description', formValue.get('description')!.value+'');
      newProject.append('technologies', formValue.get('technologies')!.value+'');
      newProject.append('link', formValue.get('link')!.value+'');
      newProject.append('github', formValue.get('github')!.value+'');
      const file = formValue.get('img')!.value;
      if(file){
        newProject.append('img', file);
      }
      this.projectService.addProject(newProject).subscribe((response) => {
        console.log('Project added successfully', response);
        this.projectAdded.emit(response);
      }, (error) => {
        console.error('Error adding project', error);
      }); 
      
      this.resetForm();
    }
  }
  onFileChange(event:any){
    if(event.target.files.length > 0){
      const file = event.target.files[0];
      this.projectForm.patchValue({
        img: file
      })
    }
  }
  onClose(): void {
    this.resetForm();
    this.close.emit();
  }

  private resetForm(): void {
    this.projectForm.reset();
    this.submitted = false;
  }

  
}
