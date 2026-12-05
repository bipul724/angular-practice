import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  name = signal('');
  id = signal(0)
  age = signal(0)
  constructor(public router: ActivatedRoute) {

  }
  ngOnInit() {
    this.router.queryParams.subscribe((params) => {
      console.log(params);
      this.name.set(params['name'])
      this.id.set(params['id'])
      this.age.set(params['age'])

    })
  }
}
