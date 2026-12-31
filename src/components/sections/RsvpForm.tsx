"use client";

import { Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { wedding, type EventId } from "@/config/wedding";
import { eventIds } from "@/lib/calendar";
import {
  MAX_BLESSING,
  MAX_GUESTS,
  validateRsvp,
  whatsappUrl,
  type RsvpErrors,
  type RsvpValues,
} from "@/lib/whatsapp";

const field =
  "mt-1.5 block min-h-12 w-full rounded-[3px] border border-gold-ink/70 bg-white px-3.5 py-2.5 text-[1.0625rem] text-ink aria-invalid:border-2 aria-invalid:border-vermilion";

/** Fields in reading order, so focus lands on the first one with a problem. */
const fieldOrder: ReadonlyArray<keyof RsvpValues> = ["name", "attending", "guests", "blessing"];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 font-medium text-[#9a2620]">
      {message}
    </p>
  );
}

export function RsvpForm({ number }: { number: string }) {
  const copy = wedding.copy.rsvp;
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<RsvpValues>({
    name: "",
    attending: [],
    guests: "1",
    blessing: "",
  });
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [openedUrl, setOpenedUrl] = useState("");

  const change = (patch: Partial<RsvpValues>) => {
    const next = { ...values, ...patch };
    setValues(next);
    setOpenedUrl("");
    // Once a problem has been shown, clear it as soon as it is fixed.
    if (Object.keys(errors).length > 0) setErrors(validateRsvp(next));
  };

  const toggle = (id: EventId, checked: boolean) => {
    change({
      attending: checked ? [...values.attending, id] : values.attending.filter((x) => x !== id),
    });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateRsvp(values);
    setErrors(found);
    const first = fieldOrder.find((key) => found[key]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappUrl(number, values);
    window.open(url, "_blank", "noopener,noreferrer");
    setOpenedUrl(url);
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="mt-8 grid gap-6">
      <div>
        <label htmlFor="rsvp-name" className="font-medium">
          {copy.name}
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={values.name}
          onChange={(event) => change({ name: event.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "rsvp-name-error" : undefined}
          className={field}
        />
        <FieldError id="rsvp-name-error" message={errors.name} />
      </div>

      <fieldset aria-describedby={errors.attending ? "rsvp-attending-error" : undefined}>
        <legend className="font-medium">{copy.attending}</legend>
        <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
          {eventIds.map((id) => (
            <label
              key={id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[3px] border border-gold-ink/70 bg-white px-3.5 has-checked:border-silk has-checked:bg-gold/15"
            >
              <input
                type="checkbox"
                name="attending"
                checked={values.attending.includes(id)}
                onChange={(event) => toggle(id, event.target.checked)}
                aria-invalid={Boolean(errors.attending)}
                className="size-5 accent-silk"
              />
              {wedding.events[id].name}
            </label>
          ))}
        </div>
        <FieldError id="rsvp-attending-error" message={errors.attending} />
      </fieldset>

      <div>
        <label htmlFor="rsvp-guests" className="font-medium">
          {copy.guests}
        </label>
        <input
          id="rsvp-guests"
          name="guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_GUESTS}
          required
          value={values.guests}
          onChange={(event) => change({ guests: event.target.value })}
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? "rsvp-guests-error" : undefined}
          className={`${field} max-w-32`}
        />
        <FieldError id="rsvp-guests-error" message={errors.guests} />
      </div>

      <div>
        <label htmlFor="rsvp-blessing" className="font-medium">
          {copy.blessing} <span className="font-normal text-ink/80">({copy.optional})</span>
        </label>
        <textarea
          id="rsvp-blessing"
          name="blessing"
          rows={4}
          maxLength={MAX_BLESSING}
          value={values.blessing}
          onChange={(event) => change({ blessing: event.target.value })}
          aria-invalid={Boolean(errors.blessing)}
          aria-describedby={errors.blessing ? "rsvp-blessing-error rsvp-count" : "rsvp-count"}
          className={field}
        />
        <p id="rsvp-count" className="mt-1 text-right text-base text-ink/80">
          {values.blessing.length} / {MAX_BLESSING}
        </p>
        <FieldError id="rsvp-blessing-error" message={errors.blessing} />
      </div>

      <button
        type="submit"
        className={buttonClass("brass", "bg-silk! text-gold-light! outline-gold-light/50! sm:justify-self-start")}
      >
        <Send className="size-5 shrink-0" aria-hidden="true" />
        {copy.submit}
      </button>

      <div role="status">
        {openedUrl && (
          <p>
            {copy.opened}{" "}
            <a
              href={openedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-silk underline underline-offset-4"
            >
              {copy.openedLink}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
