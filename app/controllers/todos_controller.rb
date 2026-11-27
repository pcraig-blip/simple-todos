class TodosController < ApplicationController
  before_action :set_todo, only: %i[ update destroy ]

  def create
    todo = Current.user.todos.build(todo_params)
    redirect_to dashboard_path, alert: (todo.save ? nil : todo.errors.full_messages.to_sentence)
  end

  def update
    redirect_to dashboard_path, alert: (@todo.update(todo_params) ? nil : @todo.errors.full_messages.to_sentence)
  end

  def destroy
    @todo.destroy
    redirect_to dashboard_path
  end

  private

  def set_todo
    @todo = Current.user.todos.find(params[:id])
  end

  def todo_params
    params.expect(todo: %i[ title description completed ])
  end
end
