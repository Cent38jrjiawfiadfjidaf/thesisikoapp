import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionGoalsSection } from './mission-goals-section';

describe('MissionGoalsSection', () => {
  let component: MissionGoalsSection;
  let fixture: ComponentFixture<MissionGoalsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionGoalsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissionGoalsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
