<?php 
namespace App\Controllers;

use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use CodeIgniter\API\ResponseTrait;

class AuthController extends BaseController {
    use ResponseTrait;

    private $key = "my_secret_key";
    

    //  Register API (insert in both tables)
    public function register() {
        $authModel = new AuthUserModel();
        $teacherModel = new TeacherModel();
        $data = $this->request->getJSON();

        // check email already exist
        if ($authModel->where('email', $data->email)->first()) {
            return $this->respond(['message'=>'Email already registered'], 400);
        }

        // insert into auth_user
        $userId = $authModel->insert([
            'email'      => $data->email,
            'first_name' => $data->first_name,
            'last_name'  => $data->last_name,
            'password'   => password_hash($data->password, PASSWORD_BCRYPT)
        ]);

        // insert into teachers
        $teacherModel->insert([
            'user_id'         => $userId,
            'university_name' => $data->university_name,
            'gender'          => $data->gender,
            'year_joined'     => $data->year_joined
        ]);

        return $this->respond(['message'=>'User Registered Successfully'],200);
    }

    //  Login API (JWT token generate)
    public function login() {
        $authModel = new AuthUserModel();
        $data = $this->request->getJSON();

        $user = $authModel->where('email',$data->email)->first();

        if(!$user || !password_verify($data->password,$user['password'])){
            return $this->respond(['message'=>'Invalid credentials'],401);
        }

        $payload = [
            "iss" => "localhost",
            "iat" => time(),
            "exp" => time() + 3600, // 1 hour expiry
            "data" => [
                "id" => $user['id'],
                "email" => $user['email']
            ]
        ];

        $jwt = JWT::encode($payload, $this->key, 'HS256');
        return $this->respond(['token'=>$jwt],200);
    }

    // Get All Users (protected)
    public function users() {
        $authModel = new AuthUserModel();
        return $this->respond($authModel->findAll(),200);
    }

  
    public function teachers() {
        $teacherModel = new TeacherModel();
        return $this->respond($teacherModel->findAll(),200);
    }
}
