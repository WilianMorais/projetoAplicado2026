import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type StatusMensagem =
  | 'pendente'
  | 'os-aberta'
  | 'cliente-solicitado'
  | 'cancelado';

interface Atendimento {
  clienteNome: string;
  placa: string;
  empresa: string;
  modelo: string;
  horarioEntrada: string;
  statusTexto: string;
  tempoSemRetorno: string;
  reclamacaoCliente: string;
  modeloProntoOs: string[];
  kmAtual: string;
}

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent {
  temAtendimento = false;

  //Para deixar sem atendimento para testes utilizar:
  //temAtendimento = false;
  //atendimento: Atendimento | null = null;

  //Quando implementar chamada API tirar o MOCK (local falso usado para teste) e colocar
  //this.carregarAtendimentoDoBackend(resposta);

  atendimento: Atendimento | null = null /*{
    clienteNome: 'Wilian',
    placa: 'CBA2341',
    empresa: 'UNISENAI TR E LOG',
    modelo: '30-320',
    horarioEntrada: '11:30',
    statusTexto: 'Atendimento Pendente',
    tempoSemRetorno: '30 min. URGENTE',
    reclamacaoCliente:
      'Veio para fazer a revisão de 20.000 km, e está consumindo muito combustível.',
    modeloProntoOs: [
      'Revisão L de 20.000 KM - Troca do óleo motor e filtros.',
      'Verificar alto consumo de combustível'
    ],
    kmAtual: '19.822'
  };*/

  mensagemExpandida = false;
  mostrarCampoCancelamento = false;
  motivoCancelamento = '';

  statusMensagem: StatusMensagem = 'pendente';
  imagemStatusAtual = 'assets/roboPendente.png';

  abrirMensagem(): void {
    if (!this.temAtendimento || !this.atendimento) {
      return;
    }

    this.mensagemExpandida = !this.mensagemExpandida;
  }

  private atualizarImagemStatus(): void {
    switch (this.statusMensagem) {
      case 'os-aberta':
        this.imagemStatusAtual = 'assets/roboOSaberta.png';
        break;
      case 'cliente-solicitado':
        this.imagemStatusAtual = 'assets/roboCliente.png';
        break;
      case 'cancelado':
        this.imagemStatusAtual = 'assets/roboCancelado.png';
        break;
      default:
        this.imagemStatusAtual = 'assets/roboPendente.png';
        break;
    }
  }

  osAberta(event: Event): void {
    event.stopPropagation();

    if (this.statusMensagem !== 'pendente') {
      return;
    }

    this.statusMensagem = 'os-aberta';
    this.mostrarCampoCancelamento = false;
    this.atualizarImagemStatus();
  }

  solicitarPresencaCliente(event: Event): void {
    event.stopPropagation();

    if (this.statusMensagem !== 'pendente') {
      return;
    }

    this.statusMensagem = 'cliente-solicitado';
    this.mostrarCampoCancelamento = false;
    this.atualizarImagemStatus();
  }

  abrirCancelamento(event: Event): void {
    event.stopPropagation();

    if (this.statusMensagem !== 'pendente') {
      return;
    }

    this.mostrarCampoCancelamento = true;
  }

  voltarCancelamento(event: Event): void {
    event.stopPropagation();
    this.mostrarCampoCancelamento = false;
    this.motivoCancelamento = '';
  }

  salvarCancelamento(event: Event): void {
    event.stopPropagation();

    if (!this.motivoCancelamento.trim()) {
      return;
    }

    this.statusMensagem = 'cancelado';
    this.mostrarCampoCancelamento = false;
    this.atualizarImagemStatus();
  }

  carregarAtendimentoDoBackend(resposta: Atendimento | null): void {
    this.atendimento = resposta;
    this.temAtendimento = !!resposta;

    if (!resposta) {
      this.mensagemExpandida = false;
      this.mostrarCampoCancelamento = false;
      this.motivoCancelamento = '';
      this.statusMensagem = 'pendente';
      this.atualizarImagemStatus();
    }
  }
}