import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IProject } from '../../../../../core/Model/Project';
import { ProjectService } from '../../../../../core/services/project.service';

@Component({
  selector: 'app-edit-project',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.css',
})
export class EditProject implements OnChanges {
  @Input({ required: true }) project!: IProject;
  @Output() close = new EventEmitter<void>();
  @Output() projectUpdated = new EventEmitter<IProject>();

  submitted = false;

  projectForm = new FormGroup({
    title: new FormControl('', [ Validators.minLength(3)]),
    description: new FormControl('', [ Validators.minLength(10)]),
    technologies: new FormControl('' ),
    link: new FormControl('', Validators.pattern(/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$|^$/)),
    github: new FormControl('', Validators.pattern(/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$|^$/)),
    img: new FormControl<File | null>(null),
  });

  constructor(private projectService: ProjectService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['project']?.currentValue) {
      this.projectForm.patchValue({
        title: this.project.title,
        description: this.project.description,
        technologies: this.project.technologies?.join(', ') ?? '',
        link: this.project.liveUrl,
        github: this.project.githubUrl,
      });
      this.projectForm.get('img')?.setValue(null);
      this.submitted = false;
    }
  }

  onFileChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0] ?? null;
    this.projectForm.patchValue({ img: file });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.projectForm.invalid) {
      return;
    }

    const payload = new FormData();
    payload.append('title', this.projectForm.get('title')?.value ?? '');
    payload.append('description', this.projectForm.get('description')?.value ?? '');
    payload.append('technologies', this.projectForm.get('technologies')?.value ?? '');
    payload.append('link', this.projectForm.get('link')?.value ?? '');
    payload.append('github', this.projectForm.get('github')?.value ?? '');

    const file = this.projectForm.get('img')?.value;
    if (file) {
      payload.append('img', file);
    }

    this.projectService.updateProject(this.project._id, payload).subscribe({
      next: (updated) => {
        this.projectUpdated.emit(updated as IProject);
        this.onClose();
      },
      error: (error) => {
        console.error('Error updating project', error);
      },
    });
  }

  onClose(): void {
    this.close.emit();
  }

}
