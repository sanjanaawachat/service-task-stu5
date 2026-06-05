import { Injectable } from '@angular/core';
import { Istu } from '../models/Istu';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  editstuobj$:Subject<Istu>=new Subject<Istu>();
  stuArr:Istu[]= [{
    id: 1,
    fname: 'Rahul',
    lname: 'Sharma',
    email: 'rahul@gmail.com',
    contact: '9876543210'
  },
  {
    id: 2,
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya@gmail.com',
    contact: '9876543211'
  },
  {
    id: 3,
    fname: 'Amit',
    lname: 'Kumar',
    email: 'amit@gmail.com',
    contact: '9876543212'
  },
  {
    id: 4,
    fname: 'Sneha',
    lname: 'Joshi',
    email: 'sneha@gmail.com',
    contact: '9876543213'
  }
];

  constructor() { }

  fetchalldata():Observable<Istu[]>{
return of(this.stuArr);
  }

  addstu(addobj:Istu){
this.stuArr.unshift(addobj);
  }

  removedata(id:number){
let getIndex= this.stuArr.findIndex(t=>t.id===id);
this.stuArr.splice(getIndex,1);
 }
  editstu(editstu:Istu){
console.log(editstu);
  }

  updatedstu(updatedobj:Istu){
    let getIndex= this.stuArr.findIndex(t=>t.id===updatedobj.id);
    this.stuArr[getIndex]=updatedobj;
  }
}
