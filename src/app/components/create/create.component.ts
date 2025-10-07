import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorage } from 'src/app/helpers/local-storage';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css'],
})
export class CreateComponent {
  user: User = new User();
  storage = new LocalStorage();

  constructor(private router: Router) {}

  saveUser() {
    let users = this.storage.Get('users') || [];
    users.push(this.user);
    this.storage.Set('users', users);
    this.router.navigate(['/']);
  }
}
