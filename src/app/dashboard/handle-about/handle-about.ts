import { Component, OnInit, signal } from '@angular/core';
import { IJob } from '../../../core/Model/job';
import { JobsService } from '../../../core/services/jobs.service';
import { Job } from './job/job';
import { AddJob } from './add-job/add-job';
import { FormControl, FormGroup, ReactiveFormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { AboutService } from '../../../core/services/about.service';

@Component({
  selector: 'app-handle-about',
  imports: [Job, AddJob, ReactiveFormsModule],
  templateUrl: './handle-about.html',
  styleUrl: './handle-about.css',
})
export class HandleAbout implements OnInit {
  jobs = signal<IJob[]>([]);
  showAddJobModal = signal(false);
  about = signal<{_id: string, bio: string}>({_id: '', bio: ''});
  bioForm !: FormGroup
  constructor(private jobService: JobsService, private aboutService: AboutService) {}

  ngOnInit(): void {
    this.loadJobs();
    this.loadAbout();
    this.bioForm = new FormGroup({
      bio : new FormControl('')
    });
    
    
  }
  loadAbout() {
    this.aboutService.getAbout().subscribe((data: any) => {
      this.about.set(data);
      this.bioForm.patchValue({ bio: data.bio });
    });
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

  updateBio() {
    const {bio} = this.bioForm.value;
    this.aboutService.updateAbout(bio).subscribe((updatedAbout: any) => {
      this.bioForm.patchValue({ bio: updatedAbout.bio });
    });
  }
}
