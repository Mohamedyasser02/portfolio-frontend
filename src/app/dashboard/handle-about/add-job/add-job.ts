import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IJob } from '../../../../core/Model/job';
import { JobsService } from '../../../../core/services/jobs.service';

@Component({
    selector: 'app-add-job',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-job.html',
    styleUrl: './add-job.css',
})
export class AddJob implements OnInit {
    @Output() jobAdded = new EventEmitter<IJob>();
    @Output() close = new EventEmitter<void>();

    addJobForm!: FormGroup;

    constructor(private jobService: JobsService) {
    
    }
    ngOnInit(): void {
        this.addJobForm = new FormGroup({
        title: new FormControl('', Validators.required),
        company: new FormControl('', Validators.required),
        description: new FormControl('', Validators.required),
        startDate: new FormControl('', Validators.required),
        endDate: new FormControl(''),
        location: new FormControl('', Validators.required),
        typeOfWork: new FormControl('', Validators.required),
        });
    }

    saveNewJob() {
        if (this.addJobForm.valid) {
        const newJob = {
            title: this.addJobForm.get('title')?.value,
            company: this.addJobForm.get('company')?.value,
            description: this.addJobForm.get('description')?.value,
            startDate: new Date(this.addJobForm.get('startDate')?.value),
            endDate:  new Date(this.addJobForm.get('endDate')?.value),
            location: this.addJobForm.get('location')?.value,
            typeOfWork: this.addJobForm.get('typeOfWork')?.value,
        };

        this.jobService.addJob(newJob).subscribe(
            (response: any) => {
            console.log('Job added successfully:', response);
            this.jobAdded.emit(response);
            this.close.emit();
            },
            (error) => {
            console.error('Error adding job:', error);
            }
        );
        }
    }

    closeModal() {
        this.close.emit();
    }
}
