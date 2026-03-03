import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Note } from "@/hooks/useQueries";
import { Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NoteFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, body: string) => Promise<void>;
  editNote?: Note | null;
  isPending: boolean;
}

export function NoteForm({
  open,
  onClose,
  onSubmit,
  editNote,
  isPending,
}: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(editNote?.title ?? "");
      setBody(editNote?.body ?? "");
    }
  }, [open, editNote]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await onSubmit(title.trim(), body.trim());
    onClose();
  }

  const isEditing = !!editNote;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="note_form.modal"
        className="sm:max-w-md bg-card border-border shadow-note rounded-2xl p-0 overflow-hidden"
      >
        {/* Decorative top border */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-200 via-stone-300 to-amber-200" />

        <div className="px-6 pb-6 pt-4">
          <DialogHeader className="mb-4">
            <DialogTitle className="font-serif text-2xl text-foreground italic">
              {isEditing ? "Editar nota" : "Nueva nota"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="note-title"
                className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
              >
                Título
              </Label>
              <Input
                id="note-title"
                data-ocid="note_form.title_input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Dale un título a tu nota..."
                required
                maxLength={80}
                className="bg-secondary border-input focus:ring-ring font-sans text-base"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="note-body"
                className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
              >
                Contenido
              </Label>
              <Textarea
                id="note-body"
                data-ocid="note_form.textarea"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Escribe aquí tu nota..."
                rows={5}
                maxLength={2000}
                className="bg-secondary border-input focus:ring-ring font-sans text-base resize-none leading-relaxed"
              />
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                data-ocid="note_form.cancel_button"
                onClick={onClose}
                disabled={isPending}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4 mr-1" />
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="note_form.submit_button"
                disabled={isPending || !title.trim()}
                className="bg-primary text-primary-foreground hover:opacity-90 font-semibold"
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending
                  ? "Guardando..."
                  : isEditing
                    ? "Guardar cambios"
                    : "Crear nota"}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
