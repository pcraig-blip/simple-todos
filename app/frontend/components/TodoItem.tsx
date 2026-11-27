import { useState } from "react"
import { router } from "@inertiajs/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import type { Todo } from "@/types/inertia"

export function TodoItem({ todo }: { todo: Todo }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description ?? "")

  const url = `/todos/${todo.id}`

  function toggle(completed: boolean) {
    router.patch(url, { todo: { completed } }, { preserveScroll: true })
  }

  function startEdit() {
    setTitle(todo.title)
    setDescription(todo.description ?? "")
    setEditing(true)
  }

  function save(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    router.patch(
      url,
      { todo: { title, description } },
      { preserveScroll: true, onSuccess: () => setEditing(false) },
    )
  }

  function remove() {
    router.delete(url, { preserveScroll: true })
  }

  if (editing) {
    return (
      <li className="rounded-lg border border-hairline bg-surface p-4">
        <form onSubmit={save} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor={`todo-title-${todo.id}`}>Title</label>
            <Input
              id={`todo-title-${todo.id}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`todo-description-${todo.id}`}>Description</label>
            <textarea
              id={`todo-description-${todo.id}`}
              className="form-control form-control-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={!title.trim()}>
              Save
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li
      className={
        "flex items-start gap-3 rounded-lg border border-hairline p-4 " +
        (todo.completed ? "bg-page" : "bg-surface")
      }
    >
      <Checkbox
        className="mt-1"
        checked={todo.completed}
        onChange={(e) => toggle(e.target.checked)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <strong className={todo.completed ? "line-through" : undefined}>{todo.title}</strong>
          <Badge tone={todo.completed ? "accent" : "muted"}>
            {todo.completed ? "Completed" : "Incomplete"}
          </Badge>
        </div>
        {todo.description && (
          <p className={"mt-1 whitespace-pre-wrap" + (todo.completed ? " line-through" : "")}>
            {todo.description}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={startEdit}>
          Edit
        </Button>
        <Button size="sm" variant="danger" onClick={remove}>
          Delete
        </Button>
      </div>
    </li>
  )
}
