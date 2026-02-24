import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IJob } from '../Model/job';

@Injectable({
  providedIn: 'root',
})
export class JobsService {
  private readonly jobsUrl = 'http://localhost:3000/jobs';
  private readonly adminJobsUrl = 'http://localhost:3000/admin/jobs';
  constructor(private http: HttpClient) {}

  getJobs() {
    return this.http.get(this.jobsUrl);
  }
  addJob(job:object){
    const token = localStorage.getItem('authToken');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.post(this.adminJobsUrl, job, { headers });
  }
  deleteJob(jobId:string){
    const token = localStorage.getItem('authToken');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.delete(`${this.adminJobsUrl}/${jobId}`, { headers });
  }
  updateJob(jobId:string, job:IJob){
    const token = localStorage.getItem('authToken');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.put(`${this.adminJobsUrl}/${jobId}`, job, { headers });
  }
}
