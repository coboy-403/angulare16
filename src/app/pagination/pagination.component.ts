import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { Config } from '../models/Config';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {

  qst=0;

  @Input()
  conf:Config;

  @Output()
  notifyParent:EventEmitter<number> = new EventEmitter<number>();

  send(p:number){
    this.notifyParent.emit(p);
    this.qst=p;
  }
}
