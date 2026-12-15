import { Component, Input } from '@angular/core';
import { Option } from '../models/Option';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-option',
  imports: [FormsModule],
  templateUrl: './option.component.html',
  styleUrl: './option.component.css'
})
export class OptionComponent {

  @Input()
  odata:Option=null!;

  @Input()
  displayoption:string="quiz";


  @Input()
  type:string = "Multiple Choice";

  change(){
    
    this.odata.isSelected = !this.odata.isSelected;
    console.log("change",this.odata);
  }
}
