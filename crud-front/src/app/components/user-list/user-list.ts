import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { UserService } from '../../services/user-service';
import { EditUser } from '../edit-user/edit-user';

@Component({
  selector: 'app-user-list',
  imports: [EditUser],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  users: any[] = [];
  selectedUserForEdit: any = null;

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadUsers();

    this.userService.refreshNeeded$.subscribe(() => {
      this.loadUsers();
    });
  }

  loadUsers() {
    this.userService.getAll().subscribe({
      next: (dadosRetornados) => {
        this.users = dadosRetornados;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Error at searching users:', erro);
      },
    });
  }

  deleteUser(userId: string) {
    this.userService.delete(userId).subscribe({
      next: () => {
        console.log(`Usuário com ID ${userId} deletado com sucesso!`);
        // A lista vai recarregar sozinha graças ao tap() lá no serviço!
      },
      error: (erro) => {
        console.error('Erro ao deletar usuário:', erro);
        alert('Não foi possível deletar o usuário.');
      },
    });
  }

  openEditWindow(user: any) {
    this.selectedUserForEdit = user;
  }

  closeEditWindow(){
    this.selectedUserForEdit = null;
  }
}
