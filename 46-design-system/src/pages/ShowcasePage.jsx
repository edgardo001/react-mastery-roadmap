import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectLabel,
} from '../components/ui/Select';
import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalTitle,
  ModalDescription,
} from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '../components/ui/Tooltip';

const sections = [
  {
    id: 'button',
    label: 'Button',
    component: 'Button',
    variants: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    sizes: ['sm', 'md', 'lg'],
    code: `<Button variant="primary" size="md">
  Click me
</Button>`,
  },
  {
    id: 'input',
    label: 'Input',
    component: 'Input',
    code: `<Input placeholder="Escribe algo..." />
<Input label="Email" type="email" />
<Input error errorMessage="Campo requerido" />`,
  },
  {
    id: 'modal',
    label: 'Modal',
    component: 'Modal',
    code: `<Modal>
  <ModalTrigger>Open</ModalTrigger>
  <ModalContent>
    <ModalTitle>Title</ModalTitle>
    <ModalDescription>Desc</ModalDescription>
  </ModalContent>
</Modal>`,
  },
  {
    id: 'select',
    label: 'Select',
    component: 'Select',
    code: `<Select>
  <SelectTrigger>
    <SelectValue placeholder="Selecciona..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Opción 1</SelectItem>
  </SelectContent>
</Select>`,
  },
  {
    id: 'toast',
    label: 'Toast',
    component: 'Toast',
    code: `toast.success("Guardado!")`,
  },
  {
    id: 'tooltip',
    label: 'Tooltip',
    component: 'Tooltip',
    code: `<Tooltip>
  <TooltipTrigger>Hover</TooltipTrigger>
  <TooltipContent>Info</TooltipContent>
</Tooltip>`,
  },
];

function ShowcasePage() {
  const toast = useToast();
  const [copyLabel, setCopyLabel] = useState({});

  const handleCopy = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopyLabel((prev) => ({ ...prev, [id]: 'Copiado!' }));
    setTimeout(() => setCopyLabel((prev) => ({ ...prev, [id]: 'Copiar' })), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Catálogo de Componentes</h1>
        <p className="mt-2 text-slate-500">
          Todos los componentes del sistema de diseño con sus variantes.
        </p>
      </div>

      <div className="space-y-16">
        {sections.map((sec) => (
          <section key={sec.id} id={sec.id}>
            <div className="mb-4 flex items-center gap-3">
              <h2 className="text-xl font-semibold text-slate-900">{sec.label}</h2>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500 font-mono">
                {sec.component}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 p-6">
              {/* Live preview */}
              <div className="flex flex-wrap items-end gap-4">
                <ComponentPreview id={sec.id} toast={toast} />
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-slate-900 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">JSX</span>
                <button
                  onClick={() => handleCopy(sec.id, sec.code)}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  {copyLabel[sec.id] || 'Copiar'}
                </button>
              </div>
              <pre className="text-sm text-green-400 overflow-x-auto">
                <code>{sec.code}</code>
              </pre>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function ComponentPreview({ id, toast }) {
  const [modalOpen, setModalOpen] = useState(false);

  switch (id) {
    case 'button':
      return (
        <>
          {['primary', 'secondary', 'outline', 'ghost', 'danger'].map((v) => (
            <Button key={v} variant={v}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Button>
          ))}
          <Button loading>Cargando</Button>
        </>
      );
    case 'input':
      return (
        <div className="flex flex-col gap-4 w-full max-w-xs">
          <Input placeholder="Default input" />
          <Input variant="ghost" placeholder="Ghost variant" />
          <Input label="Con label" placeholder="Email" />
          <Input error errorMessage="Este campo es obligatorio" placeholder="Error state" />
          <Input disabled value="Deshabilitado" />
        </div>
      );
    case 'modal':
      return (
        <Modal open={modalOpen} onOpenChange={setModalOpen}>
          <ModalTrigger asChild>
            <Button>Abrir Modal</Button>
          </ModalTrigger>
          <ModalContent size="md">
            <ModalTitle>Título del Modal</ModalTitle>
            <ModalDescription>
              Este es un modal construido con Radix UI Dialog. Totalmente accesible,
              con foco atrapado y cierre con Escape.
            </ModalDescription>
            <div className="mt-6 flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setModalOpen(false)}>
                Confirmar
              </Button>
            </div>
          </ModalContent>
        </Modal>
      );
    case 'select':
      return (
        <Select>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Selecciona una fruta" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Frutas</SelectLabel>
              <SelectItem value="manzana">Manzana</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="naranja">Naranja</SelectItem>
              <SelectItem value="uva">Uva</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      );
    case 'toast':
      return (
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => toast.success('Operación exitosa')}>
            Success
          </Button>
          <Button variant="danger" onClick={() => toast.error('Algo salió mal')}>
            Error
          </Button>
          <Button variant="secondary" onClick={() => toast.info('Información')}>
            Info
          </Button>
          <Button variant="outline" onClick={() => toast.warning('Cuidado!')}>
            Warning
          </Button>
        </div>
      );
    case 'tooltip':
      return (
        <TooltipProvider>
          <div className="flex gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover arriba</Button>
              </TooltipTrigger>
              <TooltipContent side="top">Tooltip arriba</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover derecha</Button>
              </TooltipTrigger>
              <TooltipContent side="right">Tooltip derecha</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      );
    default:
      return null;
  }
}

export default ShowcasePage;
