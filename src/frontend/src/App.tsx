import { NoteCard } from "@/components/NoteCard";
import { NoteForm } from "@/components/NoteForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import {
  useAddNote,
  useDeleteNote,
  useNotes,
  useUpdateNote,
} from "@/hooks/useQueries";
import type { Note } from "@/hooks/useQueries";
import {
  AlertCircle,
  BookOpen,
  Loader2,
  NotebookPen,
  PlusCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const MAX_NOTES = 10;

export default function App() {
  const { data: notes = [], isLoading, isError } = useNotes();
  const addNote = useAddNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  const [formOpen, setFormOpen] = useState(false);
  const [editNote, setEditNote] = useState<Note | null>(null);

  const noteCount = notes.length;
  const atLimit = noteCount >= MAX_NOTES;

  function openCreate() {
    if (atLimit) return;
    setEditNote(null);
    setFormOpen(true);
  }

  function openEdit(note: Note) {
    setEditNote(note);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditNote(null);
  }

  async function handleSubmit(title: string, body: string) {
    try {
      if (editNote) {
        await updateNote.mutateAsync({ id: editNote.id, title, body });
        toast.success("Nota actualizada");
      } else {
        await addNote.mutateAsync({ title, body });
        toast.success("Nota creada");
      }
    } catch {
      toast.error("Ocurrió un error. Intenta de nuevo.");
      throw new Error("Submit failed");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteNote.mutateAsync(id);
      toast.success("Nota eliminada");
    } catch {
      toast.error("No se pudo eliminar la nota.");
    }
  }

  const isPending = editNote ? updateNote.isPending : addNote.isPending;

  return (
    <>
      {/* Background image */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage:
            "url('/assets/generated/notebook-tablet-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        aria-hidden="true"
      />

      {/* Frosted glass full-page overlay */}
      <div className="fixed inset-0 z-0 glass-overlay" aria-hidden="true" />

      {/* App shell */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* ── Header ──────────────────────────────────────── */}
        <header className="sticky top-0 z-20 border-b border-border/60 bg-card/70 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <NotebookPen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl italic text-foreground leading-none">
                  DC Notebook
                </h1>
                <p className="text-xs text-muted-foreground font-medium tracking-wide mt-0.5 hidden sm:block">
                  Tus ideas, siempre contigo
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="font-mono text-sm px-3 py-1 bg-secondary text-secondary-foreground border border-border"
              >
                {noteCount}&nbsp;/&nbsp;{MAX_NOTES}
              </Badge>

              <Button
                data-ocid="notes.add_button"
                onClick={openCreate}
                disabled={atLimit}
                className={`font-semibold gap-2 transition-all ${
                  atLimit
                    ? "opacity-50 cursor-not-allowed"
                    : "bg-primary text-primary-foreground hover:opacity-90 shadow-note"
                }`}
                title={
                  atLimit
                    ? `Límite de ${MAX_NOTES} notas alcanzado`
                    : "Agregar nueva nota"
                }
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {atLimit ? "Límite alcanzado" : "Nueva nota"}
                </span>
                <span className="sm:hidden">Nueva</span>
              </Button>
            </div>
          </div>
        </header>

        {/* ── Main content ────────────────────────────────── */}
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8">
          {/* Limit warning banner */}
          {atLimit && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 px-4 py-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-800 text-sm font-medium flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              Límite de {MAX_NOTES} notas alcanzado. Elimina una para crear
              otra.
            </motion.div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div
              data-ocid="notes.loading_state"
              className="flex flex-col items-center justify-center py-24 gap-4 text-muted-foreground"
            >
              <Loader2 className="w-8 h-8 animate-spin opacity-50" />
              <p className="text-sm font-medium">Cargando tus notas…</p>
            </div>
          )}

          {/* Error state */}
          {isError && !isLoading && (
            <div
              data-ocid="notes.error_state"
              className="flex flex-col items-center justify-center py-24 gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-7 h-7 text-destructive" />
              </div>
              <div className="text-center">
                <p className="font-serif italic text-xl text-foreground">
                  Algo salió mal
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  No se pudieron cargar las notas.
                </p>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && noteCount === 0 && (
            <motion.div
              data-ocid="notes.empty_state"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-24 gap-5 text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-card shadow-note flex items-center justify-center">
                <BookOpen
                  className="w-10 h-10 text-muted-foreground/50"
                  strokeWidth={1.2}
                />
              </div>
              <div>
                <p className="font-serif italic text-2xl text-foreground/80">
                  Tu cuaderno está vacío
                </p>
                <p className="text-sm text-muted-foreground mt-1.5 max-w-xs">
                  Crea tu primera nota y empieza a capturar tus ideas.
                </p>
              </div>
              <Button
                onClick={openCreate}
                className="bg-primary text-primary-foreground hover:opacity-90 gap-2 font-semibold mt-1"
              >
                <PlusCircle className="w-4 h-4" />
                Crear primera nota
              </Button>
            </motion.div>
          )}

          {/* Notes grid */}
          {!isLoading && !isError && noteCount > 0 && (
            <div
              data-ocid="notes.list"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {notes.map((note, idx) => (
                  <NoteCard
                    key={note.id.toString()}
                    note={note}
                    index={idx + 1}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                    isDeleting={deleteNote.isPending}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>

        {/* ── Footer ──────────────────────────────────────── */}
        <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <p className="text-xs text-muted-foreground/60 text-center">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-muted-foreground transition-colors"
              >
                Built with ♥ using caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>

      {/* ── Note form modal ──────────────────────────────── */}
      <NoteForm
        open={formOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        editNote={editNote}
        isPending={isPending}
      />

      <Toaster position="bottom-right" richColors />
    </>
  );
}
