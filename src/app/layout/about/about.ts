import { Component, OnInit, signal } from '@angular/core';
import { AboutService } from '../../../core/services/about.service';
import { JobsService } from '../../../core/services/jobs.service';
import { IJob } from '../../../core/Model/job';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [DatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  aboutBio = signal<string>('');
  jobs = signal<IJob[]>([]);
  constructor(private aboutService:AboutService,private jobService:JobsService){}
  ngOnInit(): void {
    this.aboutService.getAbout().subscribe((data: any) => {
      this.aboutBio.set(data.bio);
    });
    this.jobService.getJobs().subscribe((data: any) => {
      this.jobs.set(data);
    });
  }
}
