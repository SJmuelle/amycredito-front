import { AbstractControl, FormGroup, Validators } from "@angular/forms";
import { isBefore } from "date-fns";

export function beforeToday(control: AbstractControl) {
  const date = new Date(control.value);
  return isBefore(date, new Date()) ? null : { beforeToday: true };
}
export function nullControl(form: FormGroup, controls: string[]) {
  controls.forEach(control => {
    form.get(control)?.setValidators(null)
    form.get(control)?.reset()
  });
  form.updateValueAndValidity()
}
export function requiredControl(form: FormGroup, controls: string[]) {
  controls.forEach(control => {
    form.get(control)?.setValidators([Validators.required])
  });
  form.updateValueAndValidity()
}

/*
export function validatePlazos(control: AbstractControl) {
  const cuotas  = control.get('cuotas')?.value;
  const minimo  = control.get('min')?.value;
  const maximo  = control.get('max')?.value;
  return minimo <= cuotas && cuotas <= maximo ? null : { invalidTerm: true };
}

export function validateAmount(control: AbstractControl) {
  const monto         = control.get('monto')?.value;
  const monto_minimo  = control.get('monto_minimo')?.value;
  const monto_maximo  = control.get('monto_maximo')?.value;
  return monto_minimo < monto && monto < monto_maximo ? null : { invalidAmount: true };
}

export function validateSalary(control: AbstractControl) {
  const salario         = control.get('salario')?.value;
  const salario_minimo  = control.get('salario_minimo')?.value;
  return salario_minimo < salario ? null : { invalidSalary: true };
}



*/