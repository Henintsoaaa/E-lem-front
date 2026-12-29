import { useState, type ComponentProps } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type PasswordInputProps = {
  id: string
  autoComplete: string
  placeholder?: string
  invalid?: boolean
} & Omit<ComponentProps<'input'>, 'id' | 'type' | 'autoComplete' | 'placeholder'>

export function PasswordInput({
  id,
  autoComplete,
  placeholder = '••••••••',
  invalid,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <Input
        {...props}
        id={id}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={invalid}
        className="pr-11"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        data-auth-icon-button
        aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
        aria-pressed={visible}
        className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-muted-foreground"
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </Button>
    </div>
  )
}
