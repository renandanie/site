import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  BUDGETS,
  INTERESTS,
  SEGMENTS,
  buildLeadWhatsappUrl,
  isValidWhatsapp,
  type LeadAnswers,
} from "@/lib/lead";

const EMPTY: LeadAnswers = { name: "", whatsapp: "", segment: "", interest: "", budget: "" };

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-border bg-white/90 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15";

export function DiagnosticModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lead, setLead] = useState<LeadAnswers>(EMPTY);
  const [error, setError] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = (key: keyof LeadAnswers, value: string) => {
    setLead((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!lead.name.trim() || !lead.segment || !lead.interest || !lead.budget) {
      setError("Preencha todos os campos para continuar.");
      return;
    }
    if (!isValidWhatsapp(lead.whatsapp)) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }
    const url = buildLeadWhatsappUrl(lead);
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
    setLead(EMPTY);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/60 px-4 py-8 backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostico-titulo"
        className="relative w-full max-w-lg rounded-3xl border border-border/70 bg-white/95 p-7 backdrop-blur md:p-9"
        style={{ boxShadow: "var(--shadow-card)" }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar diagnóstico"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-border/70 bg-white text-muted-foreground transition-colors hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-semibold tracking-[0.25em] text-primary">DIAGNÓSTICO</p>
        <h2 id="diagnostico-titulo" className="mt-3 pr-10 font-serif text-3xl leading-tight text-ink">
          Solicitar Diagnóstico <span className="italic text-primary">Estratégico</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Responda 4 perguntas rápidas. Em seguida, você será direcionado ao WhatsApp com suas respostas.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-ink">
              Nome
              <input ref={firstFieldRef} className={fieldClass} value={lead.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" maxLength={80} required />
            </label>
            <label className="block text-sm font-medium text-ink">
              WhatsApp
              <input className={fieldClass} value={lead.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} autoComplete="tel" inputMode="tel" placeholder="(11) 99999-9999" maxLength={20} required />
            </label>
          </div>

          <SelectField label="Segmento do negócio" value={lead.segment} options={SEGMENTS} onChange={(value) => update("segment", value)} />
          <SelectField label="O que você busca hoje?" value={lead.interest} options={INTERESTS} onChange={(value) => update("interest", value)} />
          <SelectField label="Investimento mensal pretendido em anúncios" value={lead.budget} options={BUDGETS} onChange={(value) => update("budget", value)} />

          {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            style={{ background: "var(--gradient-cta)", boxShadow: "var(--shadow-glow)" }}
          >
            Enviar e continuar no WhatsApp <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <select className={fieldClass} value={value} onChange={(e) => onChange(e.target.value)} required>
        <option value="">Selecione uma opção</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
