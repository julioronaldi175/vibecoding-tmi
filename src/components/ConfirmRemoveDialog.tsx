import { Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { usePreferences } from '@/context/PreferencesContext'
import type { CartItem } from '@/types/shop'

interface ConfirmRemoveDialogProps {
  open: boolean
  mode: 'item' | 'clear'
  item?: CartItem | null
  totalItems: number
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export function ConfirmRemoveDialog({
  open,
  mode,
  item,
  totalItems,
  onOpenChange,
  onConfirm,
}: ConfirmRemoveDialogProps) {
  const { locale, t } = usePreferences()
  const isClear = mode === 'clear'

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-1 flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <Trash2 className="size-5" aria-hidden="true" />
          </div>
          <AlertDialogTitle>
            {isClear ? t.confirmClearTitle : t.confirmRemoveTitle}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isClear
              ? t.confirmClearDesc(totalItems)
              : item
                ? t.confirmRemoveDesc(item.product.name[locale], item.quantity)
                : ''}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {!isClear && item && (
          <div className="flex items-center gap-3.5 rounded-2xl border border-border/70 bg-card/65 p-3">
            <img
              src={item.product.image}
              alt={item.product.name[locale]}
              className="size-14 shrink-0 rounded-xl border border-border/60 object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                {item.product.name[locale]}
              </p>
              <p className="tabular-nums mt-0.5 text-xs text-muted-foreground">
                × {item.quantity}
              </p>
            </div>
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>
            {isClear ? t.confirmClearAction : t.confirmRemoveAction}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
