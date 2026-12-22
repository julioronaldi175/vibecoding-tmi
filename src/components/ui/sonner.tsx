import { Toaster as Sonner, type ToasterProps } from 'sonner'
import { usePreferences } from '@/context/PreferencesContext'

export function Toaster({ ...props }: ToasterProps) {
  const { theme } = usePreferences()

  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      richColors={false}
      toastOptions={{
        classNames: {
          toast:
            'glass-surface !rounded-2xl !px-4 !py-3 !text-foreground !border !border-border/60 !shadow-[var(--shadow-card-hover)]',
          title: '!text-sm !font-medium',
          description: '!text-xs !text-muted-foreground',
          actionButton:
            '!bg-primary !text-primary-foreground !rounded-lg !px-3 !py-1.5 !text-xs !font-semibold',
          cancelButton:
            '!bg-secondary !text-secondary-foreground !rounded-lg !px-2.5 !py-1.5 !text-xs',
          closeButton: '!border-border !bg-card !text-muted-foreground',
        },
      }}
      {...props}
    />
  )
}
