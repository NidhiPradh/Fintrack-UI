import { Component, OnInit,Input } from '@angular/core';


@Component({
    selector: 'app-dashboard',
    standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']

})


export class DashboardComponent{
  @Input() username : string = '';
}
