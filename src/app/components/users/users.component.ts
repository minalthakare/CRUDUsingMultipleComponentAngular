import { Component, OnInit } from '@angular/core';
import { LocalStorage } from 'src/app/helpers/local-storage';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  users: User[] = [];

  storage = new LocalStorage();

  ngOnInit(): void {
    this.users = this.storage.Get('users') || [];
  }

  deleteUser(id: number, name: string) {
    if (confirm(`do you want to delete user ${name}?`)) {
      this.users = this.users.filter((u) => u.userId != id);
      this.storage.Set('users', this.users);
    }
  }
}
