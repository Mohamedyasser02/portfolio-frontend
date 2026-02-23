import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandleProjects } from './handle-projects';

describe('HandleProjects', () => {
  let component: HandleProjects;
  let fixture: ComponentFixture<HandleProjects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandleProjects]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandleProjects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
