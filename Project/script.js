var app = angular.module('studentApp', []);

    app.service('StudentService', function () {

      var students = [
        { name: 'Arjun',    course: 'BCA',  city: 'Kochi',     avg: 82 },
        { name: 'Priya',    course: 'BSc',  city: 'Trichy',    avg: 74 },
        { name: 'Rahul',    course: 'BCom', city: 'Chennai',   avg: 45 },
        { name: 'Divya',    course: 'BCA',  city: 'Bangalore', avg: 91 },
        { name: 'Karthik',  course: 'MCA',  city: 'Kochi',     avg: 38 },
        { name: 'Anjali',   course: 'BSc',  city: 'Trichy',    avg: 67 }
      ];

      this.getStudents = function () { return students; };
      this.getCities   = function () { return ['Kochi', 'Trichy', 'Chennai', 'Bangalore']; };

    });

    app.controller('AppController', function ($scope, StudentService) {

      $scope.page = 'home';
      $scope.tab  = 'list';
      $scope.goTo = function (p) { $scope.page = p; };

      $scope.students       = StudentService.getStudents();
      $scope.cities         = StudentService.getCities();
      $scope.searchStudent  = '';
      $scope.filterCity     = '';
      $scope.form           = {};
      $scope.editingStudent = false;
      $scope.editingIndex   = -1;

      $scope.passCount = function () {
        return $scope.students.filter(function (s) { return s.avg >= 50; }).length;
      };

      $scope.saveStudent = function (form) {
        if (form.$invalid) return;
        if ($scope.editingStudent) {
          $scope.students[$scope.editingIndex] = angular.copy($scope.form);
          $scope.editingStudent = false;
          $scope.editingIndex   = -1;
        } else {
          $scope.students.push(angular.copy($scope.form));
          var c = $scope.form.city;
          if ($scope.cities.indexOf(c) === -1) $scope.cities.push(c);
        }
        $scope.resetForm();
        $scope.tab = 'list';
      };

      $scope.editStudent = function (s) {
        $scope.editingIndex   = $scope.students.indexOf(s);
        $scope.form           = angular.copy(s);
        $scope.editingStudent = true;
        $scope.tab            = 'add';
      };

      $scope.deleteStudent = function (index) {
        $scope.students.splice(index, 1);
      };

      $scope.resetForm = function () {
        $scope.form           = {};
        $scope.editingStudent = false;
        $scope.editingIndex   = -1;
      };

      // ── Grade Calculator ──
      $scope.gc = { name: '', math: 0, sci: 0, eng: 0, soc: 0, comp: 0 };

      $scope.gcTotal = function () {
        var g = $scope.gc;
        return (+g.math || 0) + (+g.sci || 0) + (+g.eng || 0) + (+g.soc || 0) + (+g.comp || 0);
      };

      $scope.gcAvg = function () {
        return ($scope.gcTotal() / 5).toFixed(1);
      };

      $scope.gcGrade = function () {
        var a = +$scope.gcAvg();
        return a >= 90 ? 'A+' : a >= 80 ? 'A' : a >= 70 ? 'B' : a >= 60 ? 'C' : a >= 50 ? 'D' : 'F';
      };

      $scope.gcPass = function () {
        var g = $scope.gc;
        return (+g.math  >= 35) &&
               (+g.sci   >= 35) &&
               (+g.eng   >= 35) &&
               (+g.soc   >= 35) &&
               (+g.comp  >= 35);
      };

      $scope.gcSubjects = function () {
        var g = $scope.gc;
        return [
          { name: 'Math',     mark: +g.math  || 0 },
          { name: 'Science',  mark: +g.sci   || 0 },
          { name: 'English',  mark: +g.eng   || 0 },
          { name: 'Social',   mark: +g.soc   || 0 },
          { name: 'Computer', mark: +g.comp  || 0 }
        ];
      };

      // ── To-Do ──
      $scope.tasks = [
        { name: 'Study AngularJS controllers', done: true,  time: new Date() },
        { name: 'Complete Day 3 exercises',    done: false, time: new Date() },
        { name: 'Build a mini project',        done: false, time: new Date() }
      ];

      $scope.newTask    = '';
      $scope.todoFilter = '';

      $scope.pendingTasks = function () {
        return $scope.tasks.filter(function (t) { return !t.done; }).length;
      };

      $scope.addTask = function () {
        if (!$scope.newTask.trim()) return;
        $scope.tasks.push({
          name: $scope.newTask.trim(),
          done: false,
          time: new Date()
        });
        $scope.newTask = '';
      };

      $scope.deleteTask = function (index) {
        $scope.tasks.splice(index, 1);
      };

      $scope.setFilter = function (f) {
        $scope.todoFilter = f;
      };

    });