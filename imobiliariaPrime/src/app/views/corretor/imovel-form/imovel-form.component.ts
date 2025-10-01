import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-imovel-form',
  templateUrl: './imovel-form.component.html',
  styleUrls: ['./imovel-form.component.scss']
})
export class ImovelFormComponent {
  formImovel: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formImovel = this.fb.group({
      titulo: ['', Validators.required],
      endereco: ['', Validators.required],
      preco: ['', [Validators.required, Validators.min(0)]]
    });
  }

  salvar() {
    if (this.formImovel.valid) {
      const novoImovel = this.formImovel.value;
      // Aqui você pode enviar novoImovel para o backend ou serviço
      alert('Imóvel salvo com sucesso!');
      this.formImovel.reset();
    } else {
      alert('Preencha todos os campos corretamente.');
    }
  }
}
