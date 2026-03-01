import { Component, OnInit, signal } from '@angular/core';
import { ISkill } from '../../../core/Model/skill';
import { SkillService } from '../../../core/services/skill.service';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skills = signal<ISkill[]>([]);
  constructor(private skillService: SkillService) {}
  ngOnInit(): void {
    this.skillService.getSkills().subscribe((res) => {
      this.skills.set(res as ISkill[]);
    });
  }
}
