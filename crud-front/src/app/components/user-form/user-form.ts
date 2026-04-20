import { Component, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    age: new FormControl(''),
  });

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  saveUser() {
    const data = this.form.value;

    this.userService.save(data).subscribe({
      next: (data) => {
        this.form.reset();
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error!', err),
    });
  }
}
