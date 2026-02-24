import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { IJob } from '../../../../core/Model/job';
import { DatePipe, CommonModule } from '@angular/common';
import { JobsService } from '../../../../core/services/jobs.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'app-job',
  imports: [DatePipe, ReactiveFormsModule, CommonModule],
  templateUrl: './job.html',
  styleUrl: './job.css',
})
export class Job implements OnInit {
  @Input() job!: IJob;
  @Output() edit = new EventEmitter<IJob>();
  @Output() delete = new EventEmitter<string>();

  showEditModal = signal(false);
  editForm!: FormGroup;

  constructor(private jobService: JobsService) {
  
  }
  ngOnInit(): void {
      this.editForm =new FormGroup({
      title: new FormControl('', Validators.required),
      company: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      startDate: new FormControl('', Validators.required),
      endDate: new FormControl(''),
      location: new FormControl('', Validators.required),
      typeOfWork: new FormControl('', Validators.required),
    });
  }

  openEditModal() {
    this.editForm.patchValue({
      title: this.job.title,
      company: this.job.company,
      description: this.job.description,
      startDate: this.job.startDate,
      endDate: this.job.endDate,
      location: this.job.location,
      typeOfWork: this.job.typeOfWork,
    });
    this.showEditModal.set(true);
  }

  closeEditModal() {
    this.showEditModal.set(false);
  }

  saveJob() {
    if (this.editForm.valid) {
      const editJob: IJob = {
        _id: this.job._id,
        title: this.editForm.get('title')?.value,
        company: this.editForm.get('company')?.value,
        description: this.editForm.get('description')?.value,
        startDate: this.editForm.get('startDate')?.value,
        endDate: this.editForm.get('endDate')?.value,
        location: this.editForm.get('location')?.value,
        typeOfWork: this.editForm.get('typeOfWork')?.value,
      };
      this.jobService.updateJob(editJob._id, editJob).subscribe(() => {
        console.log('Job updated successfully');
      }, (error) => {
        console.error('Error updating job', error);
      });
      this.edit.emit(editJob);
      this.closeEditModal();
    }
  }

  deleteJob() {
    this.jobService.deleteJob(this.job._id).subscribe((res) => {
      console.log(res);
    });
    this.delete.emit(this.job._id);
  }
  
}
