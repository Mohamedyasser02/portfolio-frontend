import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISkill } from '../Model/skill';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
    private readonly skillsUrl = 'http://localhost:3000/skills';
    private readonly adminSkillsUrl = 'http://localhost:3000/admin/skill';

    constructor(private http: HttpClient) {}

    getSkills() {
        return this.http.get<ISkill[]>(this.skillsUrl);
    }

    addSkill(skill: string) {
        const token = localStorage.getItem('authToken');
        return this.http.post(this.adminSkillsUrl, { skill: skill }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
    deleteSkill(skillId:string){
        const token = localStorage.getItem('authToken');
        return this.http.delete(`${this.adminSkillsUrl}/${skillId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
}
