import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ISkill } from '../../../../core/Model/skill';
import { SkillService } from '../../../../core/services/skill.service';

@Component({
  selector: 'app-skill',
  imports: [],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {
  @Input() skill!:ISkill;
  @Output() delete = new EventEmitter<string>();
  constructor(private skillService : SkillService){}

  onDelete(): void {
    this.skillService.deleteSkill(this.skill._id).subscribe(() => {
      this.delete.emit(this.skill._id);
    });
  }
}
