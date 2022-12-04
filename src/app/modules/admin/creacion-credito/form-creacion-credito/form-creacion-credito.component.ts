import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'form-creacion-credito',
  templateUrl: './form-creacion-credito.component.html',
  styleUrls: ['./form-creacion-credito.component.scss']
})
export class FormCreacionCreditoComponent implements OnInit {
  @Input() currentStep: number;

  constructor() { }

  ngOnInit(): void {
  }

}
