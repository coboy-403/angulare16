import { Component, Input } from '@angular/core';
import { Config } from '../models/Config';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-config',
  imports: [FormsModule],
  templateUrl: './config.component.html',
  styleUrl: './config.component.css'
})
export class ConfigComponent {

  @Input()
  configdata:Config;//new Config({id:0, name:"", description:"", time:0, score:0, pass:0, attempts:0, shuffle:false, showAnswer:false});
}
