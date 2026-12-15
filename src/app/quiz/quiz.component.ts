import { Component, OnInit } from '@angular/core';
import { quiz1 } from '../Data/Quiz1data';
import { QuestionComponent } from '../question/question.component';
import { PaginationComponent } from '../pagination/pagination.component';
import { Quiz } from '../models/Quiz';
import { ConfigComponent } from '../config/config.component';

@Component({
  selector: 'app-quiz',
  imports: [QuestionComponent, PaginationComponent, ConfigComponent,DatePipe],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent implements OnInit {
  duree=0;
  start=new Date();
  date=new Date();
  ngOnInit(): void {
    setInterval(() => {
      this.date = new Date();
      this.duree = Math.floor((this.date.getTime() - this.start.getTime()) / 1000);
      if(this.duree>this.quizdata.config.duration){
        this.display="submit";
        this.quizdata.config.allowReview=false;
      }
    }, 1000);
  }


  quizdata:Quiz=new Quiz(quiz1);
  display="quiz";

  page=0;
  recuper(p:number){
    console.log(" quizdata",this.quizdata);
    console.log(" recuoperation ds le parant page",p);
    this.page = p;
  }
}
