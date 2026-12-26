"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";
import { enquiryTopics } from "@/content/contact";

const fieldClass =
  "h-11 w-full rounded-lg border border-border bg-card px-3 text-base text-card-foreground outline-none focus:border-accent! focus:ring-2 focus:ring-accent/30";

export function ContactForm({ topic }: { topic?: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendMessage,
    {
      status: "idle",
    },
  );

  if (state.status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-border bg-card p-6"
      >
        <h2 className="text-lg font-semibold">Your message is on its way.</h2>
        <p className="mt-2 text-muted-foreground">
          I&apos;ll reply to the email address you gave.
        </p>
      </div>
    );
  }

  // Keyed on the state so a failed send puts back what was typed: React clears
  // the fields of a form after its action runs.
  return (
    <form
      action={action}
      key={JSON.stringify(state)}
      className="flex flex-col gap-5"
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        What do you need?
        <select
          name="topic"
          required
          defaultValue={state.values?.topic ?? topic ?? ""}
          className={fieldClass}
        >
          <option value="" disabled>
            Choose one
          </option>
          {enquiryTopics.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={state.values?.name}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            defaultValue={state.values?.email}
            className={fieldClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          defaultValue={state.values?.message}
          placeholder="What you're building, who it's for, and when you need it."
          className={`${fieldClass} h-auto py-2.5`}
        />
      </label>

      {/* Hidden from people and screen readers; bots fill it in. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {state.error ? (
        <p
          role="alert"
          className="text-sm font-medium text-red-700 dark:text-red-300"
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="h-11 self-start rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
