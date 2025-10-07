import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStorage } from 'src/app/helpers/local-storage';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css'],
})
export class EditComponent implements OnInit {
  users : User[] | any;
  user: User = new User();
  storage = new LocalStorage();
  id : any;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');

    this.users = this.storage.Get('users') || [];

    let existingUser = this.users.find(
      (u: { userId: string | null }) => u.userId == this.id
    );

    if (existingUser) {
      this.user = existingUser;
    }
  }

  saveUser() {   
    let existingUser: User | any = this.users.find((u: { userId: any; }) => u.userId == this.id);
    let index = this.users.indexOf(existingUser);

    this.users[index].name = this.user.name;
    this.users[index].city = this.user.city;

    this.storage.Set('users', this.users);

    this.router.navigate(['/']);
  }
}
