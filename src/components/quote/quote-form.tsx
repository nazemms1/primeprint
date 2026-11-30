"use client";

import { Check, Copy, MessageCircle, Pencil, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { InstagramIcon } from "@/components/brand/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Dictionary } from "@/i18n/dictionaries/en";
import {
  buildQuoteMessage,
  getQuoteChannel,
  validateQuote,
  type QuoteChannel,
  type QuoteErrors,
} from "@/lib/quote";
import { useQuoteSelection } from "./quote-context";

type Props = {
  labels: Dictionary["quote"];
  products: { id: string; name: string }[];
  contact: { whatsapp: string; instagram: string };
};

const fieldClass = "h-12 bg-card px-3.5 text-base md:text-base";

export function QuoteForm({ labels, products, contact }: Props) {
  const { product, setProduct } = useQuoteSelection();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [needsDesign, setNeedsDesign] = useState(false);
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [result, setResult] = useState<
    { message: string; channel: QuoteChannel } | null
  >(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const options = [...products, { id: "other", name: labels.otherProduct }];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const request = { name, product, quantity, needsDesign, details };
    const found = validateQuote(request);
    setErrors(found);

    const firstInvalid = (["name", "product", "quantity"] as const).find(
      (field) => found[field],
    );
    if (firstInvalid) {
      document.getElementById(`quote-${firstInvalid}`)?.focus();
      return;
    }

    const message = buildQuoteMessage(
      request,
      {
        intro: labels.messageIntro,
        name: labels.messageName,
        product: labels.messageProduct,
        quantity: labels.messageQuantity,
        design: labels.messageDesign,
        designReady: labels.designReady,
        designNeeded: labels.designNeeded,
        details: labels.messageDetails,
      },
      options.find((option) => option.id === product)?.name ?? labels.otherProduct,
    );
    setCopyState("idle");
    setResult({ message, channel: getQuoteChannel(contact, message) });
  }

  async function copy(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  if (result) {
    const isWhatsapp = result.channel.type === "whatsapp";
    return (
      <div
        role="status"
        className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-3 duration-300"
      >
        <div>
          <h3 className="flex items-center gap-2 text-2xl font-bold">
            <span className="grid size-8 place-items-center rounded-full bg-brand-blush">
              <Check aria-hidden="true" className="size-5" />
            </span>
            {labels.readyTitle}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {isWhatsapp ? labels.readyWhatsapp : labels.readyInstagram}
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">{labels.messageLabel}</p>
          <pre className="rounded-xl border bg-mist p-4 font-sans text-base leading-relaxed break-words whitespace-pre-wrap select-all">
            {result.message}
          </pre>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild size="xl">
            <a
              href={result.channel.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (!isWhatsapp) void copy(result.message);
              }}
            >
              {isWhatsapp ? (
                <MessageCircle aria-hidden="true" />
              ) : (
                <InstagramIcon />
              )}
              {isWhatsapp ? labels.sendWhatsapp : labels.openInstagram}
            </a>
          </Button>
          <Button type="button" size="xl" variant="outline" onClick={() => copy(result.message)}>
            {copyState === "copied" ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
            {copyState === "copied" ? labels.copied : labels.copy}
          </Button>
          <Button type="button" size="xl" variant="ghost" onClick={() => setResult(null)}>
            <Pencil aria-hidden="true" />
            {labels.edit}
          </Button>
        </div>
        {copyState === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {labels.copyFailed}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="quote-name" label={labels.name} error={errors.name && labels.errors.name}>
        <Input
          id="quote-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={labels.namePlaceholder}
          aria-invalid={errors.name}
          aria-describedby={errors.name ? "quote-name-error" : undefined}
          className={fieldClass}
        />
      </Field>

      <Field
        id="quote-quantity"
        label={labels.quantity}
        error={errors.quantity && labels.errors.quantity}
      >
        <Input
          id="quote-quantity"
          name="quantity"
          inputMode="numeric"
          maxLength={9}
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          placeholder={labels.quantityPlaceholder}
          aria-invalid={errors.quantity}
          aria-describedby={errors.quantity ? "quote-quantity-error" : undefined}
          className={fieldClass}
        />
      </Field>

      <Field
        id="quote-product"
        label={labels.product}
        error={errors.product && labels.errors.product}
        className="sm:col-span-2"
      >
        <Select value={product} onValueChange={setProduct}>
          <SelectTrigger
            id="quote-product"
            aria-invalid={errors.product}
            aria-describedby={errors.product ? "quote-product-error" : undefined}
            className="w-full bg-card px-3.5 text-base data-[size=default]:h-12"
          >
            <SelectValue placeholder={labels.productPlaceholder} />
          </SelectTrigger>
          <SelectContent position="popper">
            {options.map((option) => (
              <SelectItem key={option.id} value={option.id} className="min-h-10 text-base">
                {option.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">{labels.design}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { value: false, label: labels.designReady },
            { value: true, label: labels.designNeeded },
          ].map((choice) => (
            <label
              key={choice.label}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-input bg-card px-3.5 py-2 transition-all duration-200 hover:border-brand-teal-mid/40 hover:bg-mist/50 has-checked:border-primary has-checked:bg-primary/5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="design"
                checked={needsDesign === choice.value}
                onChange={() => setNeedsDesign(choice.value)}
                className="size-4 accent-primary"
              />
              <span className="text-sm font-medium">{choice.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="quote-details" label={labels.details} className="sm:col-span-2">
        <Textarea
          id="quote-details"
          name="details"
          maxLength={800}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder={labels.detailsPlaceholder}
          className="min-h-28 bg-card px-3.5 py-3 text-base md:text-base"
        />
      </Field>

      <Button
        type="submit"
        size="xl"
        className="group sheen-surface shadow-md shadow-brand-teal/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-teal/25 sm:col-span-2"
      >
        {labels.submit}
        <Send
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
        />
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string | false;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className ?? ""}`}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
