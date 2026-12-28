import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfile } from './user-profile';

describe('UserProfile', () => {
  let component: UserProfile;
  let fixture: ComponentFixture<UserProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the user information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img')?.getAttribute('src')).toBe(component.user.photo);
    expect(compiled.textContent).toContain('Doe John');
    expect(compiled.textContent).toContain('25');
  });

  it('should update the quote when typing', async () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'Hello Angular';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.user.quote).toBe('Hello Angular');
    expect(fixture.nativeElement.querySelector('.quote')?.textContent).toContain('Hello Angular');
  });

  it('should hide the age when clicking the button', async () => {
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const age = fixture.nativeElement.querySelector('.age') as HTMLElement;
    expect(age.hidden).toBe(true);
  });
});
