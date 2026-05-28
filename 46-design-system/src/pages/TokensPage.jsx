import { colors, semanticColors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight } from '../tokens/typography';

function ColorSwatch({ name, shades }) {
  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-slate-900 text-sm capitalize">{name}</h3>
      </div>
      <div className="p-2 grid grid-cols-5 gap-1">
        {Object.entries(shades).map(([k, v]) => (
          <div key={k} className="text-center">
            <div
              className="h-10 w-full rounded border border-slate-100"
              style={{ backgroundColor: v }}
            />
            <span className="text-[10px] text-slate-500 mt-0.5 block">
              {k}
            </span>
            <span className="text-[10px] text-slate-400 block font-mono">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpacingBlock({ name, value }) {
  return (
    <div className="flex items-center gap-4 py-2">
      <span className="w-16 text-right text-sm font-mono text-slate-500">
        {name}
      </span>
      <div
        className="h-6 rounded bg-blue-500 shrink-0"
        style={{ width: value }}
      />
      <span className="text-xs text-slate-400 font-mono">{value}</span>
    </div>
  );
}

function TypeScale({ label, value, className }) {
  return (
    <div className="flex items-center gap-6 py-3 border-b border-slate-100">
      <div className="w-24 shrink-0">
        <span className="text-xs font-mono text-slate-400">{label}</span>
        <span className="block text-[10px] text-slate-300 font-mono">{value}</span>
      </div>
      <p className={className} style={{ fontSize: value }}>
        The quick brown fox jumps over the lazy dog
      </p>
    </div>
  );
}

export default function TokensPage() {
  const colorEntries = Object.entries(colors);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Design Tokens</h1>
        <p className="mt-2 text-slate-500">
          Todas las variables de diseño que componen el sistema.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Colores</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {colorEntries.map(([name, shades]) => (
            <ColorSwatch key={name} name={name} shades={shades} />
          ))}
        </div>
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Colores Semánticos</h3>
          <div className="flex flex-wrap gap-4">
            {Object.entries(semanticColors).map(([name, value]) => (
              <div key={name} className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3">
                <div className="h-8 w-8 rounded border border-slate-200" style={{ backgroundColor: value }} />
                <div>
                  <p className="text-sm font-medium text-slate-900">{name}</p>
                  <p className="text-xs text-slate-400 font-mono">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Espaciado</h2>
        <p className="text-sm text-slate-500 mb-4">Basado en escala de 0.25rem (4px)</p>
        <div className="max-w-lg">
          {Object.entries(spacing).map(([k, v]) => (
            <SpacingBlock key={k} name={k} value={v} />
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Tipografía</h2>
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Font Families</h3>
            {Object.entries(fontFamily).map(([k, v]) => (
              <div key={k} className="mb-2">
                <p className="text-xs text-slate-400 font-mono">{k}</p>
                <p className="text-sm text-slate-700" style={{ fontFamily: v }}>{v}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Font Weights</h3>
            {Object.entries(fontWeight).map(([k, v]) => (
              <div key={k} className="mb-2 flex items-center gap-3">
                <p className="text-xs text-slate-400 font-mono w-20">{k}</p>
                <p className="text-lg text-slate-700" style={{ fontWeight: v }}>Peso {v}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="font-semibold text-slate-900 mb-4">Escala de Tamaños</h3>
        <div className="rounded-lg border border-slate-200 p-4">
          {Object.entries(fontSize).map(([k, v]) => (
            <TypeScale key={k} label={k} value={v} />
          ))}
        </div>

        <h3 className="font-semibold text-slate-900 mt-8 mb-4">Line Heights</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(lineHeight).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-400 font-mono">{k}</p>
              <p className="text-xs text-slate-500 font-mono">{v}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
