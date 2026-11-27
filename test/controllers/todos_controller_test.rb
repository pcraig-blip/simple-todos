require "test_helper"

class TodosControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:one)
    @todo = todos(:one)
  end

  def log_in
    post login_path, params: { email: @user.email, password: "password" }
  end

  test "requires login" do
    post todos_path, params: { todo: { title: "x" } }
    assert_redirected_to login_path
  end

  test "creates a todo for the current user" do
    log_in
    assert_difference -> { @user.todos.count }, 1 do
      post todos_path, params: { todo: { title: "New", description: "Desc" } }
    end
    assert_redirected_to dashboard_path
  end

  test "rejects blank title" do
    log_in
    assert_no_difference -> { Todo.count } do
      post todos_path, params: { todo: { title: "" } }
    end
    assert_redirected_to dashboard_path
  end

  test "toggles completion both ways" do
    log_in
    patch todo_path(@todo), params: { todo: { completed: true } }
    assert @todo.reload.completed
    patch todo_path(@todo), params: { todo: { completed: false } }
    assert_not @todo.reload.completed
  end

  test "edits title and description" do
    log_in
    patch todo_path(@todo), params: { todo: { title: "Changed", description: "D" } }
    assert_equal "Changed", @todo.reload.title
  end

  test "deletes a todo" do
    log_in
    assert_difference -> { Todo.count }, -1 do
      delete todo_path(@todo)
    end
  end

  test "cannot modify another user's todo" do
    log_in
    other = todos(:two)
    patch todo_path(other), params: { todo: { title: "Hacked" } }
    assert_response :not_found
    assert_no_difference -> { Todo.count } do
      delete todo_path(other)
    end
  end

  test "dashboard lists only the current user's todos" do
    log_in
    get dashboard_path
    assert_response :success
    assert_no_match(/Second user/, response.body)
  end
end
