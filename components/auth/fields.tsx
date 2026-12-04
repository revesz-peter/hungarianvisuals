"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"
import { REGEXP_ONLY_DIGITS } from "input-otp"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"

/** Mono, uppercase labels: the same voice as the landing page's eyebrows. */
const labelClass =
  "font-mono text-[11px] font-normal tracking-wider text-muted-foreground uppercase"
const inputClass =
  "h-11 rounded-full bg-background px-5 text-[15px] md:text-[15px]"

type TextFieldProps = Omit<React.ComponentProps<typeof Input>, "id"> & {
  label: string
  name: string
  error?: string
  description?: React.ReactNode
  /** Rendered on the label's row, right-aligned (for example "Forgot password?"). */
  aside?: React.ReactNode
  /** Rendered inside the input, at its right end (for example a show-password button). */
  end?: React.ReactNode
}

function TextField({
  label,
  error,
  description,
  aside,
  end,
  className,
  ...props
}: TextFieldProps) {
  const id = React.useId()
  const describedBy = [
    error ? `${id}-error` : null,
    description ? `${id}-description` : null,
  ].filter(Boolean)
  return (
    <Field data-invalid={error ? true : undefined}>
      <div className="flex items-baseline justify-between gap-3 px-1">
        <FieldLabel htmlFor={id} className={labelClass}>
          {label}
        </FieldLabel>
        {aside}
      </div>
      <div className="relative">
        <Input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy.join(" ") || undefined}
          className={cn(inputClass, end ? "pr-12" : null, className)}
          {...props}
        />
        {end ? (
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            {end}
          </div>
        ) : null}
      </div>
      {description && !error ? (
        <FieldDescription id={`${id}-description`} className="px-1 text-xs">
          {description}
        </FieldDescription>
      ) : null}
      <FieldError id={`${id}-error`} className="px-1 text-xs">
        {error}
      </FieldError>
    </Field>
  )
}

function PasswordField(props: Omit<TextFieldProps, "type">) {
  const [visible, setVisible] = React.useState(false)
  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      end={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      }
    />
  )
}

/** Six digit boxes for emailed codes. Pasting a whole code works; completing it submits the form. */
function CodeField({
  error,
  value,
  onChange,
  disabled,
}: {
  error?: string
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  const id = React.useId()
  const ref = React.useRef<HTMLInputElement>(null)
  return (
    <Field data-invalid={error ? true : undefined} className="items-center">
      <FieldLabel htmlFor={id} className={cn(labelClass, "self-start px-1")}>
        6-digit code
      </FieldLabel>
      <InputOTP
        ref={ref}
        id={id}
        name="code"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        disabled={disabled}
        value={value}
        onChange={onChange}
        onComplete={() => ref.current?.form?.requestSubmit()}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        containerClassName="justify-center gap-2"
      >
        <InputOTPGroup>
          {[0, 1, 2].map((i) => (
            <InputOTPSlot
              key={i}
              index={i}
              aria-invalid={error ? true : undefined}
              className="size-12 font-mono text-lg"
            />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((i) => (
            <InputOTPSlot
              key={i}
              index={i}
              aria-invalid={error ? true : undefined}
              className="size-12 font-mono text-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldError id={`${id}-error`} className="self-start px-1 text-xs">
        {error}
      </FieldError>
    </Field>
  )
}

/** A message about the whole form (for example a wrong email-and-password pair). */
function FormMessage({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return (
    <p
      role="alert"
      className="rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
    >
      {children}
    </p>
  )
}

export { CodeField, FormMessage, PasswordField, TextField }
