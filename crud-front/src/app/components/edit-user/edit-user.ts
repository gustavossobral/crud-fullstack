import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-edit-user',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.css',
})
export class EditUser implements OnInit {

  @Input() user: any;
  @Output() close = new EventEmitter<void>();

  editForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    age: new FormControl(''),
  });

  constructor(private userService: UserService) {}

  ngOnInit() {
    if (this.user) {
      this.editForm.patchValue({
        name: this.user.name,
        email: this.user.email,
        age: this.user.age,
      });
    }
  }

  saveEdit() {
    const dadosAtualizados = this.editForm.value;

    this.userService.update(this.user._id, dadosAtualizados).subscribe({
      next: () => {
        alert('Usuário atualizado com sucesso!');
        this.closeWindow();
      },
      error: (err) => console.error(err),
    });
  }

  closeWindow() {
    this.close.emit();
  }
}
