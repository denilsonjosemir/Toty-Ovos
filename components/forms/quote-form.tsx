"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";

import {
  BUSINESS_TYPES,
  PRODUCT_OPTIONS,
  PROVINCIA_NOMES,
  WHATSAPP_URL,
} from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SubmitState = "idle" | "submitting" | "success";

type FormState = {
  empresa: string;
  contacto: string;
  email: string;
  tipo: string;
  provincia: string;
  produto: string;
  quantidade: string;
  mensagem: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  empresa: "",
  contacto: "",
  email: "",
  tipo: "",
  provincia: "",
  produto: "",
  quantidade: "",
  mensagem: "",
};

// Validation — mirrors the design system's form-states reference:
// phone accepts 9XXXXXXXX or +244 9XXXXXXXX (spaces optional);
// email optional, validated only if filled.
function validate(f: FormState): Errors {
  const errors: Errors = {};
  if (!f.empresa.trim()) {
    errors.empresa = "Indica o nome da empresa.";
  }
  const phone = f.contacto.replace(/[\s-]/g, "");
  if (!phone) {
    errors.contacto = "Indica um número de contacto.";
  } else if (!/^(\+244)?9\d{8}$/.test(phone)) {
    errors.contacto = "Número incompleto — 9 dígitos no formato 9XXXXXXXX.";
  }
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    errors.email = "Email inválido — formato nome@dominio.ao.";
  }
  return errors;
}

const FEATURES = [
  {
    title: "Fornecimento regular",
    desc: "Encomendas recorrentes semanais ou diárias com preço fixo acordado.",
  },
  {
    title: "Escala sem problemas",
    desc: "De 30 unidades a 360 — crescemos com o teu negócio sem custo extra.",
  },
  {
    title: "Qualidade certificada",
    desc: "Todos os ovos provêm de produtores certificados com rastreabilidade total.",
  },
];

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [state, setState] = useState<SubmitState>("idle");

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (submitted) {
      setErrors(validate({ ...form, [k]: v }));
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      // focus first invalid field
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setState("submitting");
    // Simulated network round-trip — replace with a real POST / Server Action.
    await new Promise((r) => setTimeout(r, 1400));
    setState("success");
  }

  function reset() {
    setForm(EMPTY);
    setErrors({});
    setSubmitted(false);
    setState("idle");
  }

  // ── State 3: success ──────────────────────────────────────
  if (state === "success") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="max-w-md animate-fade-up text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-olive-light">
            <CheckCircle2 className="h-8 w-8 text-olive-dark" />
          </div>
          <h2 className="mb-4 font-display text-3xl text-charcoal">
            Pedido recebido
          </h2>
          <p className="mb-8 font-body text-base leading-relaxed text-charcoal/65">
            A nossa equipa irá contactar-te via WhatsApp em menos de 24 horas
            com a proposta.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="primary" onClick={reset}>
              Nova encomenda
            </Button>
            <Button asChild variant="secondary">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const submitting = state === "submitting";

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      {/* Left — pitch */}
      <div>
        <span className="mb-4 block font-body text-xs font-extrabold uppercase tracking-wider text-terra">
          Encomendas B2B
        </span>
        <h1 className="mb-6 font-display text-[clamp(28px,3.5vw,44px)] font-normal leading-tight tracking-snug text-charcoal">
          Parceiros de confiança para o teu negócio
        </h1>
        <p className="mb-10 font-body text-base leading-relaxed text-charcoal/65">
          Servimos restaurantes, supermercados, hotéis, padarias e retalhistas
          com entrega diária garantida. Preenche o formulário e recebe uma
          proposta personalizada em menos de 24h.
        </p>
        <ul className="flex flex-col gap-5">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-yolk-light">
                <CheckCircle2 className="h-[18px] w-[18px] text-charcoal" />
              </span>
              <div>
                <div className="mb-0.5 font-body text-sm font-bold text-charcoal">
                  {f.title}
                </div>
                <div className="font-body text-[13px] leading-snug text-charcoal/55">
                  {f.desc}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Right — form */}
      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-lg bg-white p-8 shadow-[0_4px_32px_rgba(42,31,24,0.10)] md:p-9"
      >
        <h2 className="mb-7 font-display text-xl text-charcoal">
          Pedido de cotação
        </h2>
        <div className="flex flex-col gap-4">
          {/* Empresa */}
          <Field id="empresa" label="Nome da empresa *" error={errors.empresa}>
            <Input
              id="empresa"
              type="text"
              placeholder="Restaurante, hotel ou empresa"
              value={form.empresa}
              invalid={!!errors.empresa}
              aria-describedby={errors.empresa ? "empresa-err" : undefined}
              onChange={(e) => set("empresa", e.target.value)}
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="contacto"
              label="WhatsApp / Telefone *"
              error={errors.contacto}
            >
              <Input
                id="contacto"
                type="tel"
                placeholder="+244 9XX XXX XXX"
                value={form.contacto}
                invalid={!!errors.contacto}
                aria-describedby={errors.contacto ? "contacto-err" : undefined}
                onChange={(e) => set("contacto", e.target.value)}
              />
            </Field>
            <Field
              id="email"
              label="Email"
              error={errors.email}
              hint="Opcional — para faturas e propostas formais"
            >
              <Input
                id="email"
                type="email"
                placeholder="email@empresa.ao"
                value={form.email}
                invalid={!!errors.email}
                aria-describedby={errors.email ? "email-err" : "email-hint"}
                onChange={(e) => set("email", e.target.value)}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="tipo" label="Tipo de negócio">
              <Select value={form.tipo} onValueChange={(v) => set("tipo", v)}>
                <SelectTrigger id="tipo" aria-label="Tipo de negócio">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {BUSINESS_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id="provincia" label="Província">
              <Select
                value={form.provincia}
                onValueChange={(v) => set("provincia", v)}
              >
                <SelectTrigger id="provincia" aria-label="Província">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {PROVINCIA_NOMES.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="produto" label="Produto pretendido">
              <Select
                value={form.produto}
                onValueChange={(v) => set("produto", v)}
              >
                <SelectTrigger id="produto" aria-label="Produto pretendido">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCT_OPTIONS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id="quantidade" label="Quantidade semanal">
              <Input
                id="quantidade"
                type="text"
                placeholder="Ex: 20 grades / semana"
                value={form.quantidade}
                onChange={(e) => set("quantidade", e.target.value)}
              />
            </Field>
          </div>

          <Field id="mensagem" label="Mensagem adicional">
            <Textarea
              id="mensagem"
              placeholder="Requisitos especiais, horários de entrega preferidos…"
              value={form.mensagem}
              onChange={(e) => set("mensagem", e.target.value)}
            />
          </Field>

          <Button
            type="submit"
            variant="primary"
            className="mt-1 w-full"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                A enviar…
              </>
            ) : (
              "Enviar pedido de cotação"
            )}
          </Button>
          <p className="text-center font-body text-[11px] text-charcoal/40">
            Resposta em menos de 24h via WhatsApp
          </p>
        </div>
      </form>
    </div>
  );
}

// ── Field wrapper: label + control + error/hint message ──────
function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p
          id={`${id}-err`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 font-body text-[11px] font-semibold text-danger-dark"
        >
          <AlertCircle className="mt-px h-3 w-3 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p
          id={`${id}-hint`}
          className="mt-1.5 font-body text-[11px] text-charcoal/50"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
