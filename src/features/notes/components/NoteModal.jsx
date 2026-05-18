import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Save } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { Modal } from '../../../components/ui/Modal'
import { Input } from '../../../components/ui/Input'
import { Textarea } from '../../../components/ui/Textarea'
import { Button } from '../../../components/ui/Button'
import { FieldError } from '../../../components/forms/FieldError'
import { noteSchema } from '../validators/noteSchema'
import { normalizeNoteForm } from '../utils/noteFactory'

export function NoteModal({ open, note, onClose, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(noteSchema),
    mode: 'onChange',
    defaultValues: normalizeNoteForm(note),
  })

  useEffect(() => {
    reset(normalizeNoteForm(note))
  }, [note, reset, open])

  const submit = handleSubmit(
    async (values) => {
      await onSubmit(values)
      onClose()
    },
    () => toast.error('Please fix validation errors'),
  )

  return (
    <Modal open={open} onClose={onClose} title={note ? 'Edit note' : 'Create note'}>
      <form className="space-y-4" onSubmit={submit}>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Title</label>
          <Input placeholder="e.g. Sprint planning notes" error={errors.title} {...register('title')} />
          <FieldError message={errors.title?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Content</label>
          <Textarea placeholder="Capture the useful details..." error={errors.content} {...register('content')} />
          <FieldError message={errors.content?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">Tags</label>
          <Input placeholder="work, research, ideas" error={errors.tags} {...register('tags')} />
          <FieldError message={errors.tags?.message} />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting || !isValid}>
            <Save size={16} />
            Save note
          </Button>
        </div>
      </form>
    </Modal>
  )
}
