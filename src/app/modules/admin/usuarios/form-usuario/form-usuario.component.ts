import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-form-usuario',
  templateUrl: './form-usuario.component.html',
  styleUrls: ['./form-usuario.component.scss']
})
export class FormUsuarioComponent implements OnInit {

  avatares = [
    { id: '1', name: 'Avatar 1', imageUrl: '' },
    { id: '2', name: 'Avatar 2', imageUrl: 'URL_de_la_imagen_2' },
    { id: '3', name: 'Avatar 3', imageUrl: 'URL_de_la_imagen_3' },
   
  ];
  form: FormGroup;
  selectedAvatar: { id: string; name: string; imageUrl: string; };
  constructor(
    private fb: FormBuilder,
    private _router: Router,
 
  
  ) {

    this.form = this.fb.group({
   
      identificacion: [''],
      nombre: [''],
      tipoUsuario: [''],
      userName: [''],
      password: [''],
      celular: [''],
      email: [''],






    });
   }


   onAvatarSelectionChange(event: any) {
    this.selectedAvatar = this.avatares.find((avatar) => avatar.id === event.value);
  }

  ngOnInit(): void {
  }

}
