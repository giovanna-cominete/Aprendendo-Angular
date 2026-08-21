import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoRemover } from './botao-remover';

describe('BotaoRemover', () => {
  let component: BotaoRemover;
  let fixture: ComponentFixture<BotaoRemover>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoRemover],
    }).compileComponents();

    fixture = TestBed.createComponent(BotaoRemover);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
