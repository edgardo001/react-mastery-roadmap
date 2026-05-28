import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Select, SelectValue, SelectTrigger, SelectContent, SelectItem,
} from '../components/ui/Select';
import {
  Modal, ModalTrigger, ModalContent, ModalTitle, ModalDescription,
} from '../components/ui/Modal';
import {
  TooltipProvider, Tooltip, TooltipTrigger, TooltipContent,
} from '../components/ui/Tooltip';

const components = [
  { id: 'button', label: 'Button' },
  { id: 'input', label: 'Input' },
  { id: 'select', label: 'Select' },
  { id: 'modal', label: 'Modal' },
  { id: 'tooltip', label: 'Tooltip' },
];

const buttonVariants = ['primary', 'secondary', 'outline', 'ghost', 'danger'];
const buttonSizes = ['sm', 'md', 'lg'];
const inputVariants = ['default', 'ghost'];
const inputSizes = ['sm', 'md', 'lg'];

function generateJSX(component, props) {
  switch (component) {
    case 'button': {
      const attrs = [
        `variant="${props.variant}"`,
        `size="${props.size}"`,
        props.disabled && 'disabled',
        props.loading && 'loading',
      ].filter(Boolean).join(' ');
      return `<Button ${attrs}>
  ${props.children || 'Click me'}
</Button>`;
    }
    case 'input': {
      const attrs = [
        `variant="${props.variant}"`,
        `size="${props.size}"`,
        props.error && 'error',
        props.disabled && 'disabled',
        props.label && `label="${props.label}"`,
        props.placeholder && `placeholder="${props.placeholder}"`,
      ].filter(Boolean).join(' ');
      return `<Input ${attrs} />`;
    }
    case 'select':
      return `<Select>
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Selecciona..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Opción 1</SelectItem>
    <SelectItem value="2">Opción 2</SelectItem>
  </SelectContent>
</Select>`;
    case 'modal':
      return `<Modal>
  <ModalTrigger>
    <Button>Abrir Modal</Button>
  </ModalTrigger>
  <ModalContent size="${props.modalSize}">
    <ModalTitle>${props.modalTitle}</ModalTitle>
    <ModalDescription>${props.modalDesc}</ModalDescription>
  </ModalContent>
</Modal>`;
    case 'tooltip':
      return `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button>Hover me</Button>
    </TooltipTrigger>
    <TooltipContent side="${props.tooltipSide}">
      ${props.tooltipContent}
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`;
    default:
      return '';
  }
}

export default function PlaygroundPage() {
  const [selected, setSelected] = useState('button');
  const [props, setProps] = useState({
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    children: 'Click me',
    placeholder: 'Escribe algo...',
    label: '',
    error: false,
    modalSize: 'md',
    modalTitle: 'Título',
    modalDesc: 'Descripción del modal',
    tooltipSide: 'top',
    tooltipContent: 'Tooltip info',
  });
  const [modalOpen, setModalOpen] = useState(false);

  const set = (key, value) => setProps((p) => ({ ...p, [key]: value }));

  const renderPreview = () => {
    switch (selected) {
      case 'button':
        return <Button variant={props.variant} size={props.size} disabled={props.disabled} loading={props.loading}>{props.children}</Button>;
      case 'input':
        return <Input variant={props.variant} size={props.size} disabled={props.disabled} error={props.error} label={props.label || undefined} placeholder={props.placeholder} />;
      case 'select':
        return (
          <Select>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Selecciona..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Opción 1</SelectItem>
              <SelectItem value="2">Opción 2</SelectItem>
              <SelectItem value="3">Opción 3</SelectItem>
            </SelectContent>
          </Select>
        );
      case 'modal':
        return (
          <Modal open={modalOpen} onOpenChange={setModalOpen}>
            <ModalTrigger asChild>
              <Button>Abrir Modal</Button>
            </ModalTrigger>
            <ModalContent size={props.modalSize}>
              <ModalTitle>{props.modalTitle}</ModalTitle>
              <ModalDescription>{props.modalDesc}</ModalDescription>
              <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cerrar</Button>
              </div>
            </ModalContent>
          </Modal>
        );
      case 'tooltip':
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent side={props.tooltipSide}>{props.tooltipContent}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Playground</h1>
      <p className="text-slate-500 mb-10">
        Selecciona un componente y ajusta sus props en tiempo real.
      </p>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
              Componente
            </label>
            <div className="flex flex-col gap-1">
              {components.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id)}
                  className={`rounded-md px-3 py-2 text-sm text-left transition-colors ${
                    selected === c.id
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 block">
              Props
            </label>
            <div className="space-y-4">
              {selected === 'button' && (
                <>
                  <PropSelect label="Variant" value={props.variant} options={buttonVariants} onChange={(v) => set('variant', v)} />
                  <PropSelect label="Size" value={props.size} options={buttonSizes} onChange={(v) => set('size', v)} />
                  <PropToggle label="Disabled" value={props.disabled} onChange={(v) => set('disabled', v)} />
                  <PropToggle label="Loading" value={props.loading} onChange={(v) => set('loading', v)} />
                  <PropText label="Text" value={props.children} onChange={(v) => set('children', v)} />
                </>
              )}
              {selected === 'input' && (
                <>
                  <PropSelect label="Variant" value={props.variant} options={inputVariants} onChange={(v) => set('variant', v)} />
                  <PropSelect label="Size" value={props.size} options={inputSizes} onChange={(v) => set('size', v)} />
                  <PropToggle label="Disabled" value={props.disabled} onChange={(v) => set('disabled', v)} />
                  <PropToggle label="Error" value={props.error} onChange={(v) => set('error', v)} />
                  <PropText label="Label" value={props.label} onChange={(v) => set('label', v)} />
                  <PropText label="Placeholder" value={props.placeholder} onChange={(v) => set('placeholder', v)} />
                </>
              )}
              {selected === 'modal' && (
                <>
                  <PropSelect label="Size" value={props.modalSize} options={['sm', 'md', 'lg', 'full']} onChange={(v) => set('modalSize', v)} />
                  <PropText label="Title" value={props.modalTitle} onChange={(v) => set('modalTitle', v)} />
                  <PropText label="Description" value={props.modalDesc} onChange={(v) => set('modalDesc', v)} />
                </>
              )}
              {selected === 'tooltip' && (
                <>
                  <PropSelect label="Side" value={props.tooltipSide} options={['top', 'right', 'bottom', 'left']} onChange={(v) => set('tooltipSide', v)} />
                  <PropText label="Content" value={props.tooltipContent} onChange={(v) => set('tooltipContent', v)} />
                </>
              )}
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="flex min-h-[300px] items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white p-8">
            {renderPreview()}
          </div>

          <div className="rounded-lg bg-slate-900 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">JSX Generado</span>
              <button
                onClick={() => navigator.clipboard.writeText(generateJSX(selected, props))}
                className="text-xs text-blue-400 hover:text-blue-300"
              >
                Copiar
              </button>
            </div>
            <pre className="text-sm text-green-400 overflow-x-auto">
              <code>{generateJSX(selected, props)}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropSelect({ label, value, options, onChange }) {
  return (
    <div>
      <label className="text-xs text-slate-500 mb-1 block">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function PropToggle({ label, value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
      />
      {label}
    </label>
  );
}

function PropText({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs text-slate-500 mb-1 block">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
