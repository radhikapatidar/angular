import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateDrivenFome } from './template-driven-fome';

describe('TemplateDrivenFome', () => {
  let component: TemplateDrivenFome;
  let fixture: ComponentFixture<TemplateDrivenFome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateDrivenFome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateDrivenFome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
