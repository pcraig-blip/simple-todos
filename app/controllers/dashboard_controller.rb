class DashboardController < ApplicationController
  def show
    todos = Current.user.todos.order(:created_at, :id).map do |t|
      t.slice(:id, :title, :description, :completed)
    end
    render inertia: "Dashboard", props: { todos: todos }
  end
end
