# Componente Angular — Alert (`AlertComponent`)

Implementação standalone em Angular baseada em `components/alert.html` (`component_alert/code.html`), preservando os tokens do **Enterprise B2B Design System** e todas as cinco variantes: `info`, `warning`, `error`, `toast` e `compact-list`.

---

## 1. `alert.component.ts`

```ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertVariant = 'info' | 'warning' | 'error' | 'toast' | 'compact-list';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
})
export class AlertComponent {
  @Input() variant: AlertVariant = 'info';
  @Input() title?: string;
  @Input() message = '';
  @Input() items: string[] = [];
  @Input() dismissible = false;
  @Input() visible = true;

  @Output() closed = new EventEmitter<void>();

  close(): void {
    this.visible = false;
    this.closed.emit();
  }
}
```

---

## 2. `alert.component.html`

```html
@if (visible) {
  @switch (variant) {
    @case ('info') {
      <div
        role="alert"
        class="flex items-start gap-3 p-4 bg-brand-soft border border-border rounded text-light-on-surface"
      >
        <span class="material-symbols-outlined text-brand-navy text-[20px] mt-0.5" aria-hidden="true">info</span>
        <div class="flex-1 text-body-md">
          @if (title) {
            <strong class="block text-label-md font-semibold text-brand-navy mb-0.5">{{ title }}</strong>
          }
          <span>{{ message }}</span>
        </div>
      </div>
    }

    @case ('warning') {
      <div
        role="alert"
        class="flex items-start gap-3 p-4 bg-warning-bg border border-warning/30 rounded text-light-on-surface"
      >
        <span class="material-symbols-outlined text-warning text-[20px] mt-0.5" aria-hidden="true">warning</span>
        <div class="flex-1 text-body-md">
          @if (title) {
            <strong class="block text-label-md font-semibold text-warning">{{ title }}</strong>
          }
          <span class="text-body-sm text-light-on-surface">{{ message }}</span>
        </div>
      </div>
    }

    @case ('error') {
      <div
        role="alert"
        class="flex items-start gap-3 p-4 bg-danger-bg border border-danger-border rounded text-light-on-surface"
      >
        <span class="material-symbols-outlined text-danger text-[20px] mt-0.5" aria-hidden="true">cancel</span>
        <div class="flex-1 text-body-md">
          @if (title) {
            <strong class="block text-label-md font-semibold text-danger">{{ title }}</strong>
          }
          <span class="text-body-sm text-light-on-surface">{{ message }}</span>
        </div>
      </div>
    }

    @case ('toast') {
      <div
        role="status"
        class="inline-flex items-center justify-between gap-3 px-4 py-3 bg-light-on-surface text-light-on-primary rounded-md shadow-[0_10px_25px_-5px_rgba(23,36,51,0.2)] max-w-md"
      >
        <div class="flex items-center gap-2.5">
          <span class="material-symbols-outlined text-[20px] text-success-bg" aria-hidden="true">check_circle</span>
          <span class="text-body-md">{{ message }}</span>
        </div>
        @if (dismissible) {
          <button
            type="button"
            (click)="close()"
            aria-label="Fechar aviso"
            class="text-light-on-primary/80 hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-primary rounded"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
          </button>
        }
      </div>
    }

    @case ('compact-list') {
      <ul class="flex flex-col gap-1.5 p-3.5 bg-warning-bg border border-warning/30 rounded">
        @for (item of items; track item) {
          <li class="flex items-center gap-2 text-body-sm text-light-on-surface">
            <span class="material-symbols-outlined text-[16px] text-warning shrink-0" aria-hidden="true">warning</span>
            <span>{{ item }}</span>
          </li>
        }
      </ul>
    }
  }
}
```

---

## 3. Exemplos de Uso

```html
<app-alert
  variant="warning"
  title="Avisos financeiros"
  message="O valor apresentado na comunicação difere do valor atendido no pedido. Este aviso não impede o envio da prévia."
/>

<app-alert
  variant="toast"
  message="Conferência salva e anexos vinculados com sucesso."
  [dismissible]="true"
  (closed)="aoFecharToast()"
/>

<app-alert
  variant="compact-list"
  [items]="[
    'Fornecedor sem atualização cadastral nos últimos 180 dias.',
    '2 itens aguardando confirmação de peso bruto no embarque.'
  ]"
/>
```

## 4. Uso na aplicação — notificações flutuantes globais

Monte uma única região de notificações na raiz da aplicação, ao lado da área que renderiza as rotas. Ela atende também as rotas públicas, como Login. O formulário, a página ou o serviço publica a notificação no momento em que conhece o resultado da ação.

| Aspecto | Referência |
|---|---|
| Severidades | Sucesso com `check_circle`, erro com `cancel`, aviso com `warning` e informação com `info`. |
| Superfície | Fundo `light-on-surface`, texto branco, ícone com cor semântica clara, raio de 14 px e sombra discreta. |
| Posição | Canto superior direito, a 24 px das bordas (12 px em telas de até 600 px), largura máxima de 28 rem. Entra e sai deslizando pela direita em 240 ms (sem animação com `prefers-reduced-motion`). |
| Acessibilidade | `role="alert"` para erro e `role="status"` para as outras variantes. Botão com rótulo **Fechar aviso**. |
| Duração aplicada | 5 segundos para sucesso; 10 segundos para erro e aviso. |
| Mensagens | Validações, falhas de consulta ou gravação, avisos, confirmações e sucessos usam o mesmo padrão. Preserve o destaque dos campos inválidos. |
| Detalhes | Alertas da prévia ou de bloqueio podem conter uma lista rolável. Mantenha os mesmos dados na seção de conferência ou no detalhe do registro para consulta posterior. |

Veja a [demonstração interativa](component_alert/code.html) (variante `alert-floating-toast`).


## Superfície semântica clara — v1.2.0

Para uma superfície clara em contexto escuro, componha explicitamente
`class="eb-alert eb-alert-warning eb-semantic-light"` no elemento do alerta,
com texto em elementos descendentes que herdam a cor. A classe não ativa tema global.
Não aplique ao toast de fundo escuro. As variantes anteriores permanecem disponíveis;
verifique texto e fundo computados, incluindo títulos e links, com contraste ≥4,5:1.
