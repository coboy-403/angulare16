import { Component, Input } from '@angular/core';
import { OptionComponent } from '../option/option.component';
import { Question } from '../models/Question';

@Component({
  selector: 'app-question',
  imports: [OptionComponent],
  templateUrl: './question.component.html',
  styleUrl: './question.component.css'
})
export class QuestionComponent {

  @Input()
  qdata:Question=null!;

  @Input()
  displayquestion:string="quiz";

  isOption()
  {
    return this.qdata.options.filter((o)=>o.isSelected==true).length>0;
  }

  isCorrect()
  {
    return this.qdata.options.every((o)=> o.isAnswer==o.isSelected);
  }
}
