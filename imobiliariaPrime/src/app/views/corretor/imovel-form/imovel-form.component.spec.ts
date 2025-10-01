import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-novo-imovel',
  templateUrl: './imovel-form.component.html'
})
export class NovoImovelComponent {
formImovel: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formImovel = this.fb.group({
      titulo: ['', Validators.required],
      endereco: ['', Validators.required],
      preco: [0, Validators.required]
    });
  }

  salvar() {
    if (this.formImovel.valid) {
      console.log('📌 Dados do imóvel:', this.formImovel.value);
      alert('✅ Imóvel cadastrado com sucesso!');
      // Aqui você pode chamar um service para salvar no backend
    } else {
      alert('⚠️ Preencha todos os campos obrigatórios.');
    }
  }
}
