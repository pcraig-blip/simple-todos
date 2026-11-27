import { useState } from "react"
import { router } from "@inertiajs/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function TodoForm() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [submitting, setSubmitting] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    router.post(
      "/todos",
      { todo: { title, description } },
      {
        preserveScroll: true,
        onStart: () => setSubmitting(true),
        onSuccess: () => {
          setTitle("")
          setDescription("")
        },
        onFinish: () => setSubmitting(false),
      },
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="new-todo-title">New to-do</label>
        <Input
          id="new-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          required
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="new-todo-description">Description</label>
        <textarea
          id="new-todo-description"
          className="form-control form-control-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details"
        />
      </div>
      <div>
        <Button type="submit" disabled={submitting || !title.trim()}>
          Add to-do
        </Button>
      </div>
    </form>
  )
}
