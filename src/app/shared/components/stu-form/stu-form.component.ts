import { Component, OnInit, ViewChild } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { NgForm } from '@angular/forms';
import { Istu } from '../../models/Istu';

@Component({
  selector: 'app-stu-form',
  templateUrl: './stu-form.component.html',
  styleUrls: ['./stu-form.component.scss']
})
export class StuFormComponent implements OnInit {
  isInEditmode:boolean=false;
  @ViewChild('stuForm') stuForm!: NgForm;
  constructor(private _stuService: StudentService) { }
editstu!:Istu;
  ngOnInit(): void {
    this.editstupatchobj();
  }
  onAddStudent() {
    let addobj: Istu = {
      ...this.stuForm.value,
      id: Date.now().toString()
    }
    console.log(addobj);
    this._stuService.addstu(addobj);
     this.stuForm.reset();
  }

  editstupatchobj() {
    this._stuService.editstuobj$.subscribe({
      next: (data) => {
           console.log(data);
          this.editstu=data;
        this.stuForm.form.patchValue(data);
     
this.isInEditmode=true;
        
      },
      error: (err) => {
        console.log(err);

      }
    })

  }

  onupdatebtn(){
    let updatedobj:Istu={
id:this.editstu.id,
...this.stuForm.value
    }
 this._stuService.updatedstu(updatedobj);
 this.isInEditmode=false;
 this.stuForm.reset();
  }
}
