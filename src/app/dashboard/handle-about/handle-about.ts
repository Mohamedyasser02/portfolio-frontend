import { Component, OnInit, signal } from '@angular/core';
import { IJob } from '../../../core/Model/job';
import { JobsService } from '../../../core/services/jobs.service';
import { Job } from './job/job';
import { AddJob } from './add-job/add-job';

@Component({
  selector: 'app-handle-about',
  imports: [Job, AddJob],
  templateUrl: './handle-about.html',
  styleUrl: './handle-about.css',
})
export class HandleAbout implements OnInit {
  jobs = signal<IJob[]>([]);
  showAddJobModal = signal(false);

  constructor(private jobService: JobsService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.getJobs().subscribe((data: any) => {
      this.jobs.set(data);
    });
  }

  toggleAddJobModal() {
    this.showAddJobModal.update(val => !val);
  }

  onJobAdded(job: IJob) {
    this.jobs.update(jobs => [...jobs, job]);
    this.showAddJobModal.set(false);
  }

  onJobEdit(job: IJob) {
    this.jobs.update(jobs => jobs.map(j => j._id === job._id ? job : j));
  }

  onJobDelete(jobId: string) {
    this.jobs.update(jobs => jobs.filter(j => j._id !== jobId));
  }
}
