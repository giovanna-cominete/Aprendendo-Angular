import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoAdd } from './botao-add';

describe('BotaoAdd', () => {
  let component: BotaoAdd;
  let fixture: ComponentFixture<BotaoAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(BotaoAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
