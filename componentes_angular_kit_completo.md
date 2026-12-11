# Componentes Angular — Kit Completo (Enterprise B2B)

Implementações standalone em Angular para todos os componentes do **Enterprise B2B Design System**, complementando o `AlertComponent` ([componente_angular_alert.md](componente_angular_alert.md)). Cada componente preserva os tokens de `tailwind.config.js`, acessibilidade e comportamentos interativos dos arquivos HTML do kit.

---

## 1. `BadgeComponent` (`components/badge.html`)

```ts
import { Component, Input } from '@angular/core';

export type BadgeVariant = 'success' | 'faturado' | 'danger' | 'warning' | 'numeric' | 'dot';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    @switch (variant) {
      @case ('numeric') {
        <span role="status" class="inline-flex items-center px-2.5 py-0.5 bg-brand-soft text-brand-navy rounded-full text-label-sm font-bold border border-brand-focus/20">
          {{ label }}
        </span>
      }
      @case ('dot') {
        <span role="status" [attr.aria-label]="ariaLabel" class="w-2.5 h-2.5 bg-danger rounded-full border-2 border-white inline-block"></span>
      }
      @default {
        <span role="status" [class]="statusClasses">
          <span [class]="dotClasses" aria-hidden="true"></span>
          <span>{{ label }}</span>
        </span>
      }
    }
  `,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'success';
  @Input() label = '';
  @Input() ariaLabel = 'Novos alertas disponíveis';

  get statusClasses(): string {
    const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-semibold border';
    const map: Record<string, string> = {
      success: 'bg-success-bg text-success border-success/20',
      faturado: 'bg-brand-soft text-brand-navy border-brand-focus/30',
      danger: 'bg-danger-bg text-danger border-danger-border',
      warning: 'bg-warning-bg text-warning border-warning/30',
    };
    return `${base} ${map[this.variant] ?? map['success']}`;
  }

  get dotClasses(): string {
    const map: Record<string, string> = {
      success: 'bg-success',
      faturado: 'bg-brand-navy',
      danger: 'bg-danger',
      warning: 'bg-warning',
    };
    return `w-1.5 h-1.5 rounded-full ${map[this.variant] ?? 'bg-success'}`;
  }
}
```

---

## 2. `ButtonComponent` (`components/button.html`)

```ts
import { Component, EventEmitter, Input, Output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'icon';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [attr.aria-label]="ariaLabel || null"
      (click)="clicked.emit($event)"
      [class]="buttonClasses"
    >
      @if (icon) {
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">{{ icon }}</span>
      }
      @if (label) {
        <span class="text-label-lg">{{ label }}</span>
      }
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() label = '';
  @Input() icon?: string;
  @Input() ariaLabel?: string;
  @Input() disabled = false;
  @Output() clicked = new EventEmitter<MouseEvent>();

  get buttonClasses(): string {
    if (this.disabled) {
      return 'inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-surface-variant text-text-muted border border-border rounded cursor-not-allowed opacity-75';
    }
    const map: Record<ButtonVariant, string> = {
      primary: 'inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors duration-state-change font-semibold',
      secondary: 'inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-surface text-light-primary border border-border rounded hover:border-brand-focus hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors duration-state-change font-semibold',
      destructive: 'inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-surface text-light-primary border border-border rounded hover:bg-danger hover:text-light-on-primary hover:border-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-danger transition-colors duration-state-change font-semibold',
      icon: 'inline-flex items-center justify-center w-9 h-9 border border-border rounded bg-light-surface text-light-primary hover:bg-brand-soft hover:border-brand-focus focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors',
    };
    return map[this.variant];
  }
}
```

---

## 3. `CardComponent` (`components/card.html`)

```ts
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <section class="bg-light-surface border border-border rounded-md overflow-hidden">
      @if (expandable) {
        <button
          type="button"
          [attr.aria-expanded]="expanded"
          (click)="toggle()"
          class="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-light-background/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors"
        >
          <div class="flex items-center gap-3 min-w-0">
            @if (icon) {
              <span class="w-9 h-9 rounded bg-brand-soft text-brand-navy flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{{ icon }}</span>
              </span>
            }
            <div class="min-w-0">
              @if (step) {
                <p class="text-label-sm uppercase tracking-wider text-brand-focus font-bold mb-0.5">{{ step }}</p>
              }
              <h3 class="font-headline text-headline-sm text-light-on-surface">{{ title }}</h3>
              @if (subtitle) {
                <p class="text-body-sm text-text-muted">{{ subtitle }}</p>
              }
            </div>
          </div>
          <span class="material-symbols-outlined text-[20px] text-brand-focus shrink-0" aria-hidden="true">
            {{ expanded ? 'expand_less' : 'expand_more' }}
          </span>
        </button>
        @if (expanded) {
          <div class="px-6 pb-6 pt-4 border-t border-border-subtle">
            <ng-content></ng-content>
          </div>
        }
      } @else {
        <div class="p-6">
          <header class="flex items-start justify-between gap-4 mb-4">
            <div>
              @if (step) {
                <p class="text-label-sm uppercase tracking-wider text-brand-focus font-bold mb-1">{{ step }}</p>
              }
              <h3 class="font-headline text-headline-md text-light-on-surface">{{ title }}</h3>
              @if (subtitle) {
                <p class="text-body-sm text-text-muted mt-1">{{ subtitle }}</p>
              }
            </div>
            @if (counterLabel) {
              <span class="px-2.5 py-1 bg-brand-soft text-brand-navy rounded-full text-label-sm font-bold">{{ counterLabel }}</span>
            }
          </header>
          <ng-content></ng-content>
        </div>
      }
    </section>
  `,
})
export class CardComponent {
  @Input() step?: string;
  @Input() title = '';
  @Input() subtitle?: string;
  @Input() counterLabel?: string;
  @Input() icon?: string;
  @Input() expandable = false;
  @Input() expanded = true;
  @Output() expandedChange = new EventEmitter<boolean>();

  toggle(): void {
    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
  }
}
```

---

## 4. `InputFieldComponent` & `SupplierLookupComponent` (`components/input-field.html`)

```ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SupplierOption {
  code: string;
  name: string;
}

@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    input[type='number'] { appearance: textfield; -moz-appearance: textfield; }
    input[type='number']::-webkit-inner-spin-button,
    input[type='number']::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  `],
  template: `
    <label class="flex flex-col gap-1.5">
      <span class="text-label-md text-light-on-surface font-semibold">{{ label }}</span>
      @if (kind === 'select') {
        <select
          [ngModel]="value"
          (ngModelChange)="valueChange.emit($event)"
          class="h-10 px-3.5 bg-light-surface border border-border rounded text-body-md text-light-on-surface focus:border-brand-focus focus:ring-1 focus:ring-brand-focus"
        >
          @for (opt of options; track opt.value) {
            <option [value]="opt.value">{{ opt.label }}</option>
          }
        </select>
      } @else {
        <div class="relative flex items-center">
          @if (icon) {
            <span class="absolute left-3 text-text-muted material-symbols-outlined text-[18px]" aria-hidden="true">{{ icon }}</span>
          }
          <input
            [type]="kind === 'decimal' ? 'number' : 'text'"
            [attr.step]="kind === 'decimal' ? '0.01' : null"
            [placeholder]="placeholder"
            [ngModel]="value"
            (ngModelChange)="valueChange.emit($event)"
            [attr.aria-invalid]="error ? 'true' : null"
            [class]="inputClasses"
          />
        </div>
      }
      @if (error) {
        <span class="text-body-sm text-danger font-medium">{{ error }}</span>
      } @else if (hint) {
        <span class="text-body-sm text-text-muted">{{ hint }}</span>
      }
    </label>
  `,
})
export class InputFieldComponent {
  @Input() label = '';
  @Input() kind: 'text' | 'decimal' | 'select' = 'text';
  @Input() placeholder = '';
  @Input() hint?: string;
  @Input() error?: string;
  @Input() icon?: string;
  @Input() options: SelectOption[] = [];
  @Input() value = '';
  @Output() valueChange = new EventEmitter<string>();

  get inputClasses(): string {
    const pad = this.icon ? 'pl-9 pr-3.5' : 'px-3.5';
    const num = this.kind === 'decimal' ? 'tabular-nums' : '';
    const state = this.error
      ? 'bg-danger-bg border-danger-border text-danger focus:border-danger focus:ring-danger'
      : 'bg-light-surface border-border text-light-on-surface focus:border-brand-focus focus:ring-brand-focus';
    return `w-full h-10 ${pad} border rounded text-body-md ${num} ${state} placeholder:text-text-muted focus:ring-1 transition-colors`;
  }
}
```

---

## 5. `TableComponent` (`components/table.html`)

```ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: true,
  template: `
    <div class="overflow-x-auto border border-border rounded-md bg-light-surface">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-border bg-light-surface-variant">
            @for (col of columns; track col) {
              <th scope="col" class="py-2.5 px-3 text-label-md text-light-on-surface font-semibold">
                {{ col }}
              </th>
            }
          </tr>
        </thead>
        <tbody class="divide-y divide-border-subtle">
          <ng-content></ng-content>
        </tbody>
      </table>
    </div>
  `,
})
export class TableComponent {
  @Input() columns: string[] = [];
}
```

---

## 6. `UploadPhotoComponent` (`components/upload-photo.html`)

```ts
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

export interface UploadQueueItem {
  name: string;
  sizeLabel: string;
  status: 'progress' | 'success' | 'error';
  progressPercent?: number;
  errorMessage?: string;
  isDemo?: boolean;
}

@Component({
  selector: 'app-upload-photo',
  standalone: true,
  template: `
    <div class="flex flex-col gap-4">
      <input
        #fileInput
        type="file"
        [multiple]="multiple"
        [accept]="accept"
        (change)="onFilesChosen($event)"
        class="sr-only"
        tabindex="-1"
      />
      <button
        type="button"
        (click)="openPicker()"
        class="w-full flex flex-col items-center justify-center gap-2 p-6 bg-light-background border border-dashed border-brand-focus rounded-md cursor-pointer hover:bg-brand-soft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors text-center"
      >
        <span class="w-10 h-10 rounded-full bg-brand-soft text-brand-navy flex items-center justify-center">
          <span class="material-symbols-outlined text-[22px]" aria-hidden="true">upload_file</span>
        </span>
        <span class="text-label-lg text-light-on-surface">Selecionar arquivos para envio</span>
        <span class="text-body-sm text-text-muted">
          Clique, pressione Enter ou Espaço · Seleção múltipla · Aceitos: {{ acceptLabel }}
        </span>
      </button>

      @if (queue.length) {
        <span class="text-label-sm uppercase tracking-wider text-text-muted">
          {{ hasDemo ? 'Fila de arquivos (demonstração)' : 'Fila de arquivos' }}
        </span>
        <ul class="flex flex-col gap-2">
          @for (item of queue; track item.name; let i = $index) {
            @if (item.status === 'progress') {
              <li class="p-3 bg-light-surface border border-border rounded flex flex-col gap-2">
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="material-symbols-outlined text-[18px] text-brand-navy shrink-0" aria-hidden="true">description</span>
                    <span class="text-body-md font-medium text-light-on-surface truncate">{{ item.name }}</span>
                    <span class="text-body-sm text-text-muted tabular-nums shrink-0">{{ item.sizeLabel }}</span>
                  </div>
                  <span class="text-label-sm text-brand-focus tabular-nums shrink-0">Enviando {{ item.progressPercent }}%</span>
                </div>
                <div class="w-full h-1.5 bg-light-surface-variant rounded-full overflow-hidden">
                  <div class="h-full bg-light-primary rounded-full" [style.width.%]="item.progressPercent ?? 0"></div>
                </div>
              </li>
            } @else if (item.status === 'success') {
              <li class="p-3 bg-success-bg border border-success/30 rounded flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="material-symbols-outlined text-[18px] text-success shrink-0" aria-hidden="true">check_circle</span>
                  <span class="text-body-md font-medium text-light-on-surface truncate">{{ item.name }}</span>
                  <span class="text-body-sm text-text-muted tabular-nums shrink-0">{{ item.sizeLabel }}</span>
                </div>
                <span class="text-label-sm text-success font-semibold shrink-0">Concluído</span>
              </li>
            } @else {
              <li class="p-3 bg-danger-bg border border-danger-border rounded flex flex-col gap-1.5">
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="material-symbols-outlined text-[18px] text-danger shrink-0" aria-hidden="true">error</span>
                    <span class="text-body-md font-medium text-danger truncate">{{ item.name }}</span>
                  </div>
                  <button
                    type="button"
                    (click)="removeItem.emit(i)"
                    class="px-2.5 py-1 bg-light-surface text-light-primary border border-border rounded text-label-sm hover:bg-danger hover:text-light-on-primary hover:border-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-danger transition-colors"
                  >
                    Remover
                  </button>
                </div>
                <span class="text-body-sm text-danger">{{ item.errorMessage }}</span>
              </li>
            }
          }
        </ul>
      }
    </div>
  `,
})
export class UploadPhotoComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  @Input() accept = '.pdf,.xml,.jpg,.jpeg,.png';
  @Input() acceptLabel = 'PDF, XML, JPG ou PNG (máx. 15 MB)';
  @Input() multiple = true;
  @Input() queue: UploadQueueItem[] = [];
  @Output() filesSelected = new EventEmitter<FileList>();
  @Output() removeItem = new EventEmitter<number>();

  get hasDemo(): boolean {
    return this.queue.some((q) => q.isDemo);
  }

  openPicker(): void {
    this.fileInput.nativeElement.click();
  }

  onFilesChosen(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) this.filesSelected.emit(input.files);
  }
}
```

---

## 7. `PaginationComponent` (`components/pagination.html`)

O rodapé e os grupos internos usam `flex-wrap` para acomodar os controles dentro do cartão. Valide a quebra em 320 px com os botões habilitados e desabilitados.

```ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex min-w-0 flex-wrap items-center justify-between gap-4 pt-2">
      <div class="flex min-w-0 flex-wrap items-center gap-3">
        <label class="inline-flex items-center gap-2 whitespace-nowrap text-body-sm text-text-muted">
          <span>Itens por página:</span>
          <select
            aria-label="Itens por página"
            [ngModel]="pageSize"
            (ngModelChange)="pageSizeChange.emit(+$event)"
            class="h-9 pl-3 pr-8 bg-light-surface border border-border rounded text-label-md text-light-on-surface focus:border-brand-focus focus:ring-1 focus:ring-brand-focus"
          >
            @for (opt of pageSizeOptions; track opt) {
              <option [value]="opt">{{ opt }}</option>
            }
          </select>
        </label>

        @if (variant === 'known-total') {
          <span class="text-body-sm text-text-muted tabular-nums">
            Página <strong class="text-light-on-surface font-semibold">{{ page }}</strong> de
            <strong class="text-light-on-surface font-semibold">{{ totalPages }}</strong> · {{ rangeLabel }}
          </span>
        } @else {
          <span class="text-body-sm text-text-muted tabular-nums">
            Página <strong class="text-light-on-surface font-semibold">{{ page }}</strong>
          </span>
        }
      </div>

      <div class="flex min-w-0 flex-wrap items-center gap-2">
        <button
          type="button"
          [disabled]="page <= 1"
          [attr.aria-disabled]="page <= 1"
          (click)="pageChange.emit(page - 1)"
          [class]="page <= 1 ? disabledBtn : enabledBtn"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">chevron_left</span>
          <span>Anterior</span>
        </button>
        <button
          type="button"
          [disabled]="!hasNext"
          [attr.aria-disabled]="!hasNext"
          (click)="pageChange.emit(page + 1)"
          [class]="!hasNext ? disabledBtn : enabledBtn"
        >
          <span>Próxima</span>
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">chevron_right</span>
        </button>
      </div>
    </div>
  `,
})
export class PaginationComponent {
  @Input() variant: 'known-total' | 'next-only' = 'known-total';
  @Input() page = 1;
  @Input() totalPages = 1;
  @Input() hasNext = true;
  @Input() pageSize = 25;
  @Input() pageSizeOptions = [10, 25, 50];
  @Input() rangeLabel = '';
  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  enabledBtn = 'inline-flex items-center gap-1 px-3 py-1.5 bg-light-surface text-light-primary border border-border rounded hover:border-brand-focus hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus transition-colors text-label-md font-semibold';
  disabledBtn = 'inline-flex items-center gap-1 px-3 py-1.5 bg-light-surface-variant text-text-muted border border-border rounded cursor-not-allowed opacity-70 text-label-md font-semibold';
}
```

---

## 8. `TopNavComponent` (`components/navigation.html`)

```ts
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, EventEmitter, HostListener, inject, Input, OnDestroy, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';

export interface NavSubscreen {
  id: string;
  label: string;
  route: string;
}

export interface NavCategory {
  id: string;
  label: string;
  icon: string;
  items: NavSubscreen[];
}

@Component({
  selector: 'app-top-nav',
  standalone: true,
  styles: [`
    .nav-slide-pill { transition: transform 220ms cubic-bezier(0.2, 0, 0, 1), width 220ms cubic-bezier(0.2, 0, 0, 1); will-change: transform, width; }
    @media (prefers-reduced-motion: reduce) {
      .nav-slide-pill { transition: none !important; }
    }
  `],
  template: `
    <nav #navRef aria-label="Módulos do portal" class="inline-flex flex-wrap items-center gap-1.5 bg-light-background p-1 rounded border border-border-subtle relative">
      <span #pillRef aria-hidden="true" class="nav-slide-pill absolute left-0 top-1 bottom-1 rounded bg-light-surface border border-border shadow-sm pointer-events-none z-0"></span>

      @for (cat of categories; track cat.id; let idx = $index) {
        <div class="relative z-10" (pointerleave)="leavePointer($event)" (pointermove)="trackPointer($event)">
          <button
            #triggerRef
            (pointerenter)="enterPointer(cat.id, $event)"
            type="button"
            aria-haspopup="menu"
            [attr.aria-expanded]="openCategoryId === cat.id"
            (click)="toggleMenu(cat.id, $event)"
            [class]="activeCategoryId === cat.id ? activeTriggerCls : idleTriggerCls"
          >
            <span class="material-symbols-outlined text-[17px]" aria-hidden="true">{{ cat.icon }}</span>
            <span>{{ cat.label }}</span>
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">expand_more</span>
          </button>

          @if (openCategoryId === cat.id) {
            <div role="menu" (pointerenter)="clearPointer()" class="absolute left-0 top-full mt-1.5 w-60 p-1.5 bg-light-surface border border-border rounded-md shadow-[0_10px_25px_-5px_rgba(23,36,51,0.1)] z-30 flex flex-col gap-0.5">
              @for (item of cat.items; track item.id) {
                <button
                  type="button"
                  role="menuitem"
                  [attr.aria-current]="activeSubscreenId === item.id ? 'page' : null"
                  (click)="selectSubscreen(cat.id, item, idx)"
                  [class]="activeSubscreenId === item.id ? activeItemCls : idleItemCls"
                >
                  {{ item.label }}
                </button>
              }
            </div>
          }
        </div>
      }
    </nav>
  `,
})
export class TopNavComponent implements AfterViewInit, OnDestroy {
  private readonly changes = inject(ChangeDetectorRef);
  @ViewChild('navRef') navRef!: ElementRef<HTMLElement>;
  @ViewChild('pillRef') pillRef!: ElementRef<HTMLElement>;
  @ViewChildren('triggerRef') triggerRefs!: QueryList<ElementRef<HTMLButtonElement>>;

  @Input() categories: NavCategory[] = [];
  @Input() activeCategoryId = '';
  @Input() activeSubscreenId = '';
  @Output() navigate = new EventEmitter<NavSubscreen>();

  // Optional mouse behavior; click remains the default.
  @Input() pointerMenus = false;
  private pointerTimer?: ReturnType<typeof setTimeout>;
  private previous?: {x: number; y: number};
  private corridor?: {origin: {x:number;y:number}; left: {x:number;y:number}; right: {x:number;y:number}};
  openCategoryId: string | null = null;
  clearPointer(): void { clearTimeout(this.pointerTimer); this.corridor = undefined; }
  enterPointer(id: string, event: PointerEvent): void {
    if (!this.pointerMenus || event.pointerType !== 'mouse' || this.corridor) return;
    this.clearPointer(); this.openCategoryId = id;
  }
  trackPointer(event: PointerEvent): void {
    if (event.pointerType === 'mouse') this.previous = {x: event.clientX, y: event.clientY};
  }
  leavePointer(event: PointerEvent): void {
    if (!this.pointerMenus || event.pointerType !== 'mouse' || !this.openCategoryId) return;
    const group = event.currentTarget as HTMLElement;
    if (group.contains(group.ownerDocument.activeElement)) return;
    const menu = group.querySelector<HTMLElement>('[role="menu"]');
    if (!menu) return;
    const rect = menu.getBoundingClientRect();
    this.clearPointer();
    this.corridor = {origin: this.previous || {x:event.clientX,y:event.clientY},
      left:{x:rect.left,y:rect.top}, right:{x:rect.right,y:rect.top}};
    this.pointerTimer = setTimeout(() => { this.openCategoryId = null; this.clearPointer(); this.changes.markForCheck(); }, 300);
  }
  @HostListener('document:pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    const c = this.corridor;
    if (!c || event.pointerType !== 'mouse') return;
    if ((event.target as Element).closest('[role="menu"]')) { this.clearPointer(); return; }
    const cross = (a: {x:number;y:number}, b: {x:number;y:number}, p: {x:number;y:number}) =>
      (b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
    const point = {x:event.clientX,y:event.clientY};
    const signs = [cross(c.origin,c.left,point), cross(c.left,c.right,point), cross(c.right,c.origin,point)];
    if (Math.abs(cross(c.origin,c.left,c.right)) < 0.01 ||
      !(signs.every(n => n >= 0) || signs.every(n => n <= 0))) {
      this.openCategoryId = null; this.clearPointer();
    }
  }
  ngOnDestroy(): void { this.clearPointer(); }

  activeTriggerCls = 'inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded text-label-md text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus whitespace-nowrap';
  idleTriggerCls = 'inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded text-label-md text-text-muted hover:text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus whitespace-nowrap';
  activeItemCls = 'flex items-center w-full min-h-[40px] text-left px-3 py-2.5 rounded bg-brand-soft text-brand-navy text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus';
  idleItemCls = 'flex items-center w-full min-h-[40px] text-left px-3 py-2.5 rounded text-light-on-surface hover:bg-light-surface-variant text-body-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-focus';

  ngAfterViewInit(): void {
    this.alignPill();
  }

  toggleMenu(catId: string, event: MouseEvent): void {
    event.stopPropagation();
    this.clearPointer();
    this.openCategoryId = this.openCategoryId === catId ? null : catId;
  }

  selectSubscreen(catId: string, item: NavSubscreen, triggerIdx: number): void {
    this.clearPointer();
    this.activeCategoryId = catId;
    this.activeSubscreenId = item.id;
    this.openCategoryId = null;
    setTimeout(() => this.alignPill(triggerIdx));
    this.triggerRefs.get(triggerIdx)?.nativeElement.focus();
    this.navigate.emit(item);
  }

  @HostListener('document:click')
  onDocClick(): void {
    this.clearPointer();
    this.openCategoryId = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.clearPointer();
    if (!this.openCategoryId) return;
    const idx = this.categories.findIndex((c) => c.id === this.openCategoryId);
    this.openCategoryId = null;
    if (idx >= 0) this.triggerRefs.get(idx)?.nativeElement.focus();
  }

  @HostListener('window:resize')
  alignPill(forceIndex?: number): void {
    const idx = forceIndex ?? this.categories.findIndex((c) => c.id === this.activeCategoryId);
    const btn = this.triggerRefs?.get(idx >= 0 ? idx : 0)?.nativeElement;
    if (!btn || !this.navRef || !this.pillRef) return;
    const navRect = this.navRef.nativeElement.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const pill = this.pillRef.nativeElement;
    pill.style.width = `${btnRect.width}px`;
    pill.style.height = `${btnRect.height}px`;
    pill.style.top = '0'; pill.style.bottom = 'auto';
    pill.style.transform = `translate(${btnRect.left - navRect.left - this.navRef.nativeElement.clientLeft}px, ${btnRect.top - navRect.top - this.navRef.nativeElement.clientTop}px)`;
  }
}
```

## 9. Busca de cliente e controles com descritivo

O controle foi aplicado na primeira etapa de Novo orçamento e Novo pedido. A ordem dos campos, a busca restrita à rede, a seleção e o fechamento dos resultados estão descritos em [Filtros e busca de cadastro](enterprise_b2b_design_system.md) (itens **Cliente e rede** e **Código e descritivo**).

## 10. Composições SCSS — v1.2.0

Os exemplos anteriores usam utilitários dos protótipos Tailwind. Eles não são classes fornecidas pelo pacote. As composições abaixo precisam somente do SCSS oficial; não são componentes Angular compilados nem exigem Tailwind.

### Carregamento local, sem serviço ou interceptor

O chamador fornece uma operação cancelável. Escolha `table`/`card` para estrutura conhecida e `dynamic` para estrutura desconhecida. Abaixo de 1 s nenhum indicador. O abort é cooperativo; a geração impede que respostas antigas substituam a atual. `markForCheck()` notifica as mudanças assíncronas também em aplicações sem Zone.js.

```ts
import { ChangeDetectorRef, Component, inject, Input, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-loading-example', standalone: true,
  template: `
    <div class="eb-card-footer">
      <ng-content select="[loading-secondary]"></ng-content>
      <button type="button" class="eb-btn eb-btn-primary" (click)="load()">Carregar exemplo</button>
    </div>
    <section [attr.aria-busy]="busy" aria-label="Resultado" style="margin-top:20px">
      @if (visible) {
        @switch (layout) {
          @case ('table') {
            <div class="eb-table-wrap eb-skeleton-table" aria-hidden="true">
              <table class="eb-table"><thead><tr><th scope="col">Descrição</th></tr></thead>
              <tbody><tr><td><span class="eb-skeleton" style="height:40px"></span></td></tr></tbody></table>
            </div>
          }
          @case ('card') {
            <article class="eb-card eb-skeleton-card" aria-hidden="true">
              <span class="eb-skeleton"></span><span class="eb-skeleton" style="min-height:40px"></span>
            </article>
          }
          @default { <span class="eb-spinner" aria-hidden="true"></span> }
        }
      }
      @if (items.length) {
        @switch (layout) {
          @case ('table') {
            <div class="eb-table-wrap"><table class="eb-table">
              <thead><tr><th scope="col">Descrição</th></tr></thead>
              <tbody>@for (item of items; track $index) { <tr><td><span style="display:block;min-height:40px">{{ item }}</span></td></tr> }</tbody>
            </table></div>
          }
          @case ('card') {
            @for (item of items; track $index) {
              <article class="eb-card"><h2 class="eb-card-title">Item de exemplo</h2><p style="margin:0;min-height:40px">{{ item }}</p></article>
            }
          }
          @default { @for (item of items; track $index) { <p>{{ item }}</p> } }
        }
      }
    </section><p role="status" aria-live="polite" style="margin:20px 0 0">{{ message }}</p>
  `,
})
export class LoadingExampleComponent implements OnDestroy {
  private readonly changes = inject(ChangeDetectorRef);
  @Input({ required: true }) request!: (signal: AbortSignal) => Promise<string[]>;
  @Input() layout: 'table' | 'card' | 'dynamic' = 'table';
  busy = false; visible = false; items: string[] = []; message = '';
  private timer?: ReturnType<typeof setTimeout>;
  private controller?: AbortController;
  private generation = 0;
  private destroyed = false;
  async load(): Promise<void> {
    if (this.destroyed) return;
    this.controller?.abort(); clearTimeout(this.timer);
    const controller = this.controller = new AbortController();
    const generation = ++this.generation;
    this.busy = true; this.visible = false; this.items = []; this.message = '';
    this.timer = setTimeout(() => {
      if (!this.destroyed && generation === this.generation) {
        this.visible = true; this.message = 'Carregando'; this.changes.markForCheck();
      }
    }, 1000);
    try {
      const items = await this.request(controller.signal);
      if (this.destroyed || generation !== this.generation) return;
      this.items = items;
      this.message = items.length ? 'Carregamento concluído.' : 'Nenhum resultado.';
    } catch {
      if (this.destroyed || generation !== this.generation) return;
      this.message = 'Não foi possível carregar.';
    } finally {
      if (!this.destroyed && generation === this.generation) {
        clearTimeout(this.timer); this.timer = undefined;
        this.busy = false; this.visible = false; this.changes.markForCheck();
      }
    }
  }
  ngOnDestroy(): void {
    this.destroyed = true; ++this.generation;
    clearTimeout(this.timer); this.controller?.abort();
  }
}
```

### KPI, ações, labels e checkbox

```html
<article class="eb-card eb-card-kpi" data-component-id="card-kpi">
  <h2 class="eb-card-title">Total de exemplo</h2>
  <p class="eb-kpi-value">R$ 123.<wbr>456.<wbr>789.<wbr>012,34</p>
  <p class="eb-kpi-support">Meta de exemplo: R$ 150.000.000.000,00</p>
</article>
<form (ngSubmit)="save()">
  <label class="eb-field"><span class="eb-label">Data</span>
    <input class="eb-input" name="date" placeholder="DD/MM/AAAA">
  </label>
  <div class="eb-card-footer" data-component-id="button-form-pair">
    <button type="button" class="eb-btn eb-btn-secondary" (click)="cancel()">Cancelar</button>
    <button type="submit" class="eb-btn eb-btn-primary">Salvar</button>
  </div>
</form>
<label class="eb-checkbox" data-component-id="checkbox-accessible">
  <input type="checkbox" [checked]="selected" [disabled]="disabled"
    (change)="selected = $any($event.target).checked">
  <span>Incluir itens de exemplo com texto que pode quebrar em várias linhas.</span>
</label>
```

`save`, `cancel`, `selected` e `disabled` pertencem ao componente da aplicação. `ngSubmit` requer `FormsModule`. O label envolve o input; não adicione handler de clique ao contêiner, nem `role="button"`, pois isso duplicaria a ativação nativa. A composição KPI não altera `.eb-total-value`.

### Seletor para critérios mutuamente exclusivos

```ts
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-search-mode-example', standalone: true, imports: [FormsModule],
  styles: [`select.eb-select {
appearance:none;
background-image:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
background-repeat:no-repeat;
background-position:right 8px center;
background-size:20px 20px;
padding-right:40px;
}
form[data-component-id="filter-mode-selector"] > .eb-form-grid { grid-template-columns:minmax(0,1fr); align-items:start; }
@media (min-width:1024px) {
  form[data-component-id="filter-mode-selector"] > .eb-form-grid { grid-template-columns:minmax(180px,1fr) minmax(220px,2fr) auto; }
  form[data-component-id="filter-mode-selector"] > .eb-form-grid > button { margin-top:22px; }
}`],
  template: `
    <form #form="ngForm" (ngSubmit)="form.valid && submit()" class="eb-card"
      data-component-id="filter-mode-selector">
      <h2 class="eb-card-title">Critérios mutuamente exclusivos</h2>
      <div class="eb-form-grid">
          <label class="eb-field"><span class="eb-label">Pesquisar por</span>
            <select class="eb-select" name="mode" [ngModel]="mode" (ngModelChange)="changeMode($event)">
              <option value="name">Nome</option><option value="code">Código</option>
            </select>
          </label>
          <div class="eb-field"><label class="eb-label" for="angular-search-value">{{ mode === 'name' ? 'Nome' : 'Código' }}</label>
            <input id="angular-search-value" class="eb-input" [name]="mode" [(ngModel)]="value" required aria-describedby="mode-hint"
              [pattern]="mode === 'code' ? '[0-9]+' : '.+'"
              [attr.inputmode]="mode === 'code' ? 'numeric' : 'text'"
              [placeholder]="mode === 'code' ? 'Ex.: 12345' : 'Ex.: Item de exemplo'">
            <span id="mode-hint" class="eb-hint">Somente o critério ativo será enviado.</span>
          </div>
          <button class="eb-btn eb-btn-primary" style="justify-self:start" type="submit" [disabled]="form.invalid">Pesquisar</button>
      </div>
    </form>
  `,
})
export class SearchModeExampleComponent {
  mode: 'name' | 'code' = 'name'; value = '';
  @Output() search = new EventEmitter<{ mode: 'name' | 'code'; value: string }>();
  changeMode(mode: 'name' | 'code'): void { this.mode = mode; this.value = ''; }
  submit(): void { this.search.emit({ mode: this.mode, value: this.value }); }
}
```

Apenas um valor existe. Mudar o modo limpa o anterior. Não aplique esta composição quando a regra exigir busca combinada; mantenha os critérios combináveis existentes.


### Composição e geometria dos exemplos — DS-R05.1

- Use `.eb-main` uma vez no shell da página. Um protótipo que já tem padding externo incorpora os cards diretamente; não deve aninhar outro `.eb-main`.
- O seletor exclusivo demonstra uma opção de grid horizontal quando cabe, com empilhamento em telas estreitas. Essa composição não é regra geral de formulário.
- No carregamento, agrupe ações em `.eb-card-footer`. O slot opcional `[loading-secondary]` permite colocar a ação secundária ao lado de Carregar: `<app-loading-example ...><button loading-secondary type="button" class="eb-btn eb-btn-secondary">Destruir exemplo</button></app-loading-example>`. O chamador continua responsável pelo handler e pela montagem/destruição.
- Skeleton deve acompanhar a estrutura e a altura do conteúdo previsto: o exemplo de tabela reserva conteúdo mínimo de duas linhas de 20 px por célula, além do padding; a descrição do card Angular reserva duas linhas de 20 px em ambos os estados, sem truncar descrições maiores. Quantidades de itens desconhecidas não garantem altura final idêntica ao placeholder.
- Em páginas que também usam reset de formulários do Tailwind, carregue o CSS oficial após esse reset para preservar altura 40 px e raio 12 px dos controles. Isso não torna Tailwind necessário ao pacote.


### Indicação visual de select nos exemplos — DS-R05.2

O reset de formulários do Tailwind usa `appearance:none` e uma seta SVG de fundo. O shorthand `background` do estilo base pode limpar essa imagem. Nos exemplos que misturam esse reset com o SCSS oficial, a composição local declara explicitamente `background-image`, posição, tamanho e padding direito de 40 px, reproduzindo a seta legada de 20 px. Não modifica `.eb-select` global nem torna Tailwind obrigatório. O elemento continua sendo `<select>` nativo, com foco, teclado, toque e disabled.
