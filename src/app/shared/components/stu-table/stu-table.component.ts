import { Component, OnInit } from '@angular/core';
import { Istu } from '../../models/Istu';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-stu-table',
  templateUrl: './stu-table.component.html',
  styleUrls: ['./stu-table.component.scss']
})
export class StuTableComponent implements OnInit {
stuArr:Istu[]=[];
  constructor(private _stuService:StudentService) { }

  ngOnInit(): void {
this.getstudata();
  }
getstudata(){
  this._stuService.fetchalldata()
  .subscribe({
    next:(data)=>{
this.stuArr=data;
    },
    error:(err)=>{
console.log(err);

    }
  })
}
onremovestu(id:number){
this._stuService.removedata(id);
}

onEditstu(editstu:Istu){
  console.log(editstu);
  
  this._stuService.editstuobj$.next(editstu);
}

}
