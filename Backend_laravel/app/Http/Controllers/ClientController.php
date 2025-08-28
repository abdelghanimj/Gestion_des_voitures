<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ClientController extends Controller
{
    public function index(){
        $clients=DB::table('clients')->get();
        return $clients;
    }
    public function store(Request $request){
        $clients=Client::create($request->all());
        return $clients;
    }
    public function show($id){
     $client=Client::find($id);
     return $client;
    }
   
    public function destroy(Client $client){
          return $client->delete();
    }
    public function counteur(){
        $nemuration=DB::table('clients')->count();
        return $nemuration;
    }
}
