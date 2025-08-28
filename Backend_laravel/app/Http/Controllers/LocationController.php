<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Location;
use App\Models\Marque;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LocationController extends Controller
{
    public function index(){
       $locations = Location::with(['voiture.marque', 'client'])->get();
        return $locations;
    }
   public function create()
{
    $clients = Client::all();
    $marques = Marque::with('voitures')->get(); // chaque marque avec ses voitures

    return response()->json([
        'clients' => $clients,
        'marques' => $marques
    ]);
}
public function store(Request $request){
   $locations= Location::create($request->all());
   return $locations;
}
public function show(){
    $reservation=DB::table('locations')->count();
    return $reservation;
}
public function destroy($id){
$client=DB::table('locations')->delete($id);
return $client;
}
}
