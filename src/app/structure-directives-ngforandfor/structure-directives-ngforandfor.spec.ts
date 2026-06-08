import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructureDirectivesNgforandfor } from './structure-directives-ngforandfor';

describe('StructureDirectivesNgforandfor', () => {
  let component: StructureDirectivesNgforandfor;
  let fixture: ComponentFixture<StructureDirectivesNgforandfor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructureDirectivesNgforandfor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructureDirectivesNgforandfor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
