<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->post('register','AuthController::register');
$routes->post('login','AuthController::login');

$routes->group('', ['filter'=>'auth'], function($routes) {
   $routes->get('users','AuthController::users');
   $routes->get('teachers','AuthController::teachers');
});

