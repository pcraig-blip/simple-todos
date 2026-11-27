require "test_helper"

class TodoTest < ActiveSupport::TestCase
  test "requires a title" do
    assert_not Todo.new(user: users(:one), title: "").valid?
    assert Todo.new(user: users(:one), title: "Ok").valid?
  end

  test "defaults to incomplete" do
    assert_equal false, Todo.create!(user: users(:one), title: "x").completed
  end
end
