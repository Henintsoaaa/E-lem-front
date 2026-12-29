import type { PropsWithChildren } from 'react'
import { Label } from '@/components/ui/label'

type FormFieldProps = PropsWithChildren<{
  id: string
  label: string
  error?: string
  hint?: string
}>

export function FormField({ id, label, error, hint, children }: FormFieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-sm text-destructive" role="alert">{error}</p>
      ) : hint ? (
        <p className="text-sm text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
