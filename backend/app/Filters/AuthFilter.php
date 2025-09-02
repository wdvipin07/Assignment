<?php
namespace App\Filters;

use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use CodeIgniter\Filters\FilterInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Config\Services;

class AuthFilter implements FilterInterface {
    private $key = "my_secret_key";

    public function before(RequestInterface $request, $arguments = null) {
        $header = $request->getHeaderLine('Authorization');
        if(!$header) {
            return Services::response()->setJSON(['message'=>'Token Required'])->setStatusCode(401);
        }

        $token = null;
        if(preg_match('/Bearer\s(\S+)/', $header, $matches)) {
            $token = $matches[1];
        }

        if(!$token) {
            return Services::response()->setJSON(['message'=>'Invalid Token Format'])->setStatusCode(401);
        }

        try {
            JWT::decode($token, new Key($this->key, 'HS256'));
        } catch (\Exception $e) {
            return Services::response()->setJSON(['message'=>'Token Invalid: '.$e->getMessage()])->setStatusCode(401);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null) {}
}
