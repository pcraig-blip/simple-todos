import { TodoForm } from "@/components/TodoForm"
import { TodoItem } from "@/components/TodoItem"
import type { Todo } from "@/types/inertia"

export function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <div className="mt-6 flex max-w-2xl flex-col gap-6">
      <TodoForm />
      {todos.length === 0 ? (
        <p>You have no to-dos yet. Add one above.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  )
}
