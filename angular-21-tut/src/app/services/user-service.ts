import { Service } from '@angular/core';

@Service()
export class UserService {
    userList(){
        return [
            {
                id:1,
                name:"John",
                email:"john@test.com",
                city:'Delhi'
            },
            {
                id:2,
                name:"Jane",
                email:"jane@test.com",
                city:'Noida'
            },
            {
                id:3,
                name:"Bob",
                email:"bob@test.com",
                city:'Gurugram'
            },
            {
                id:4,
                name:"Alice",
                email:"alice@test.com",
                city:'Bangalore'
            },
            {
                id:5,
                name:"David",
                email:"david@test.com",
                city:'Mumbai'
            }
        ]
    }
}
