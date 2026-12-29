import { z } from 'zod'

function localDateString(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const loginSchema = z.object({
  email: z.string().trim().email('Adresse email invalide.'),
  motDePasse: z
    .string()
    .min(1, 'Saisis ton mot de passe.')
    .max(128, 'Le mot de passe ne doit pas dépasser 128 caractères.'),
})

export const registerSchema = z
  .object({
    prenom: z.string().trim().min(1, 'Le prénom est obligatoire.').max(80),
    nom: z.string().trim().min(1, 'Le nom est obligatoire.').max(80),
    dateNaissance: z
      .string()
      .min(1, 'La date de naissance est obligatoire.')
      .refine((value) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
        const [year, month, day] = value.split('-').map(Number)
        const parsed = new Date(Date.UTC(year, month - 1, day))
        return parsed.getUTCFullYear() === year
          && parsed.getUTCMonth() === month - 1
          && parsed.getUTCDate() === day
      }, 'Date invalide.'),
    email: z.string().trim().email('Adresse email invalide.'),
    motDePasse: z
      .string()
      .min(8, 'Le mot de passe doit contenir au moins 8 caractères.')
      .max(128, 'Le mot de passe ne doit pas dépasser 128 caractères.'),
    confirmationMotDePasse: z.string().min(1, 'Confirme ton mot de passe.'),
  })
  .refine((values) => values.motDePasse === values.confirmationMotDePasse, {
    path: ['confirmationMotDePasse'],
    message: 'Les mots de passe ne correspondent pas.',
  })
  .refine((values) => values.dateNaissance <= localDateString(), {
    path: ['dateNaissance'],
    message: 'La date de naissance ne peut pas être dans le futur.',
  })

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Adresse email invalide.'),
})

export const resetPasswordSchema = z
  .object({
    motDePasse: z
      .string()
      .min(8, 'Le mot de passe doit contenir au moins 8 caractères.')
      .max(128, 'Le mot de passe ne doit pas dépasser 128 caractères.'),
    confirmationMotDePasse: z.string().min(1, 'Confirme ton mot de passe.'),
  })
  .refine((values) => values.motDePasse === values.confirmationMotDePasse, {
    path: ['confirmationMotDePasse'],
    message: 'Les mots de passe ne correspondent pas.',
  })
