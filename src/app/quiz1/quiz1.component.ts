import { Component } from '@angular/core';
import { quiz1 } from '../Data/Quiz1data';

@Component({
  selector: 'app-quiz1',
  imports: [],
  templateUrl: './quiz1.component.html',
  styleUrl: './quiz1.component.css'
})
export class Quiz1Component {

  data=quiz1;
  page=0;

  save(o:any){
    console.log(o);
    sessionStorage.setItem(o.id,JSON.stringify(o));
  }
  goto(page:number){
    this.page=page;
  }
}
