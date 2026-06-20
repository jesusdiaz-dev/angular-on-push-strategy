import { Component } from '@angular/core';
import { Exercise1Component } from './exercise1-mutation-trap/exercise1';
import { Exercise2Component } from './exercise2-service-stream/exercise2';
import { Exercise3Component } from './exercise3-settimeout-freeze/exercise3';
import { Exercise4Component } from './exercise4-parent-event/exercise4-parent';
import { Exercise5Component } from './exercise5-detect-changes/exercise5';
import { Exercise1ChildComponent } from "./exercise1-mutation-trap/exercise1-child";

@Component({
  selector: 'app-root',
  imports: [
    Exercise1Component,
    Exercise2Component,
    Exercise3Component,
    Exercise4Component,
    Exercise5Component,
    Exercise1ChildComponent
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
