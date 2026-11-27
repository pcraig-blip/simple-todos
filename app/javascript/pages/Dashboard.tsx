import { Head } from "@inertiajs/react"
import { AppShell } from "@/components/AppShell"
import { TodoList } from "@/components/TodoList"

import type { Todo } from "@/types/inertia"

export default function Dashboard({ todos }: { todos: Todo[] }) {
  return (
    <>
      <Head title="My to-dos">
        <meta name="description" content="Your to-do list." />
        <meta property="og:title" content="My to-dos" />
        <meta property="og:description" content="Your to-do list." />
      </Head>
      <AppShell>
        <h1>My to-dos</h1>
        <TodoList todos={todos} />
      </AppShell>
    </>
  )
}
