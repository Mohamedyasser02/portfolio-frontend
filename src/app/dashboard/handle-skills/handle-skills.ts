import { Component,OnInit,signal } from '@angular/core';
import { ISkill } from '../../../core/Model/skill';
import { SkillService } from '../../../core/services/skill.service';
import { Skill } from "./skill/skill";
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-handle-skills',
  imports: [Skill,ReactiveFormsModule],
  templateUrl: './handle-skills.html',
  styleUrl: './handle-skills.css',
})
export class HandleSkills implements OnInit {
  skills = signal<ISkill[]>([]);
  form = new FormGroup({
    skill: new FormControl('')  });
  constructor(private skillService: SkillService) {}
  ngOnInit(): void {
    this.skillService.getSkills().subscribe((data: any) => {
      this.skills.set(data);
    });
  }


  addSkill(): void {
    this.skillService.addSkill(this.form.value.skill!).subscribe((newSkill: any) => {
      this.skills.update(skills => [...skills, newSkill]);
      this.form.reset();
    });
  }

  onDeleteSkill(id: string): void {
      this.skills.update(skills => skills.filter(skill => skill._id !== id));
  }

}
