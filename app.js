var app = angular.module("todoApp", []);
app.controller("TodoController", function($scope) {
    $scope.todos = [
        { text: "Learn Dart Basics", completed: false },
        { text: "Complete Manuals", completed: false }
    ];
    $scope.addTodo = function() {
        if ($scope.newTask) {
            $scope.todos.push({
                text: $scope.newTask,
                completed: false
            });
            $scope.newTask = "";
        }
    };
    $scope.deleteTodo = function(index) {
        $scope.todos.splice(index, 1);
    };
    $scope.remaining = function() {
        return $scope.todos.filter(function(todo) {
            return !todo.completed;
        }).length;
    };
    $scope.setFilter = function(type) {
        if (type === "active") {
            $scope.statusFilter = { completed: false };
        } else if (type === "completed") {
            $scope.statusFilter = { completed: true };
        } else {
            $scope.statusFilter = {};
        }
    };
});