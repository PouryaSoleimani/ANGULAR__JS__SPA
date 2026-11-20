//? TODOS CONTROLLER
(function () {
  'use strict';
  angular.module('app').controller('TodosController', usersController)
  usersController.$inject = ['$scope', 'TodosService'];

  function usersController($scope, TodosService) {
    var $ctrl = this;
    TodosService.getAllUsers()
  }

}());