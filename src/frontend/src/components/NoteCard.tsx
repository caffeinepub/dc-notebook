import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { Note } from "@/hooks/useQueries";
import { Pencil, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface NoteCardProps {
  note: Note;
  index: number;
  onEdit: (note: Note) => void;
  onDelete: (id: bigint) => Promise<void>;
  isDeleting: boolean;
}

function formatDate(nanoseconds: bigint): string {
  const ms = Number(nanoseconds / 1_000_000n);
  return new Date(ms).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function NoteCard({
  note,
  index,
  onEdit,
  onDelete,
  isDeleting,
}: NoteCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const bodyPreview =
    note.body.length > 120 ? `${note.body.slice(0, 120)}…` : note.body;

  return (
    <>
      <motion.article
        data-ocid={`notes.item.${index}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25, delay: index * 0.04 }}
        whileHover={{ y: -3, transition: { duration: 0.18 } }}
        className="note-card relative bg-card rounded-xl shadow-note hover:shadow-note-hover transition-shadow duration-200 flex flex-col min-h-[180px] cursor-default overflow-hidden"
      >
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-amber-300/70 via-stone-300/50 to-amber-200/60 rounded-l-xl" />

        <div className="pl-6 pr-4 pt-5 pb-4 flex flex-col flex-1">
          {/* Header row */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-serif text-lg leading-snug text-foreground italic line-clamp-2 flex-1">
              {note.title}
            </h3>
            <div className="flex gap-1 shrink-0 ml-1">
              <Button
                variant="ghost"
                size="icon"
                data-ocid={`notes.edit_button.${index}`}
                onClick={() => onEdit(note)}
                className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label={`Editar nota: ${note.title}`}
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                data-ocid={`notes.delete_button.${index}`}
                onClick={() => setConfirmOpen(true)}
                disabled={isDeleting}
                className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                aria-label={`Eliminar nota: ${note.title}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Body preview */}
          {bodyPreview && (
            <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
              {bodyPreview}
            </p>
          )}

          {/* Footer */}
          <div className="mt-3 pt-2 border-t border-border/50">
            <time className="text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wide">
              {formatDate(note.createdAt)}
            </time>
          </div>
        </div>
      </motion.article>

      {/* Delete confirmation dialog */}
      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="bg-card border-border rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif italic text-xl">
              ¿Eliminar esta nota?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Esta acción no se puede deshacer. La nota "{note.title}" será
              eliminada permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="note_form.cancel_button"
              className="text-muted-foreground"
            >
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid={`notes.delete_button.${index}`}
              onClick={async () => {
                await onDelete(note.id);
                setConfirmOpen(false);
              }}
              className="bg-destructive text-destructive-foreground hover:opacity-90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
