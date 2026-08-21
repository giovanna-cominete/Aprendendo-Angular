import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataBindingAtividade } from './data-binding-atividade';

describe('DataBindingAtividade', () => {
  let component: DataBindingAtividade;
  let fixture: ComponentFixture<DataBindingAtividade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataBindingAtividade],
    }).compileComponents();

    fixture = TestBed.createComponent(DataBindingAtividade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
