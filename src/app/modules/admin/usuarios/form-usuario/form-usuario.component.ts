import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuariosService } from 'app/core/services/usuarios.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-form-usuario',
  templateUrl: './form-usuario.component.html',
  styleUrls: ['./form-usuario.component.scss']
})
export class FormUsuarioComponent implements OnInit {
  hidePassword: boolean = true;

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
    private _usuariosService:UsuariosService,
 
  
  ) {

    this.form = this.fb.group({
   
      identificacion: [''],
      nombre: [''],
      tipoUsuario: [''],
      userName: [''],
      password: ['', [
        Validators.required,
        this.validarPassword
      ]],
      celular: [''],
      email: ['',Validators.email],
      confirmPassword: ['', [Validators.required]],
     






    });
   }


   onAvatarSelectionChange(event: any) {
    this.selectedAvatar = this.avatares.find((avatar) => avatar.id === event.value);
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }



  validarPassword(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.value;
  
    // Define tus criterios de validación aquí
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*]/.test(password);
  
    const isValid = hasUppercase && hasNumber && hasSpecialChar;
  
    if (!isValid) {
      return { 'invalidPassword': true };
    }
  
    return null;
  }


  passwordsMatch() {
    const password = this.form.get('password').value;
    const confirmPassword = this.form.get('confirmPassword').value;
    return password === confirmPassword;
  }


  public save() {

    let data = this.form.value;
    this._usuariosService.GuardarUsuario(data).subscribe((res) => {
      console.log(res);

      if (res) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el usuario con exito</strong></p>',
        })
        setTimeout(() => {
          this._router.navigate(['/usuario']);

        }, 1000);
      }
    })


  }


  ngOnInit(): void {
  }

}
