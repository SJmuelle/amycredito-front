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
  passwordForm: FormGroup;

  form: FormGroup;
  hideConfirmPassword: boolean;
 
  constructor(
    private fb: FormBuilder,
    private _router: Router,
    private _usuariosService:UsuariosService,
 
  
  ) {

    this.form = this.fb.group({
   
      identificacion: [''],
      nombreCompleto: ['', [Validators.required]],
      tipoUsuario: [''],
      userName: ['', [Validators.required]],
      password: ['', [
        Validators.required,
        this.validarPassword
      ]],
      celular: [''],
      email: ['',Validators.email],
      confirmPassword: ['', [Validators.required]]
    },{
      validators: this.passwordMatchValidator






    });
   }


  
   passwordMatchValidator(formGroup: FormGroup) {
    const password = formGroup.get('password').value;
    const confirmPassword = formGroup.get('confirmPassword').value;
  
    if (password !== confirmPassword) {
      formGroup.get('confirmPassword').setErrors({ mismatch: true });
    } else {
      formGroup.get('confirmPassword').setErrors(null);
    }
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
    const password = this.form.value.password;
    const confirmPassword = this.form.value.confirmPassword;
    
    if (password === confirmPassword) {
      return true;
    } else {
      console.error("Las contraseñas no coinciden");
      return false;
    }
  }
  


  public save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

  
    let data = this.form.value;
   
    data.avatarUsuario="";
    data.accesToken="";
    delete data.confirmPassword;
    console.log(data);

    this._usuariosService.GuardarUsuario(data).subscribe((res) => {
      console.log(res);
  
      if (res) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el usuario con éxito</strong></p>',
        });
        setTimeout(() => {
          this._router.navigate(['/usuario']);
        }, 1000);
      }
    });
  }
  

  toggleConfirmPasswordVisibility() {
    this.hideConfirmPassword = !this.hideConfirmPassword;
}



  ngOnInit(): void {

    
  }

}
