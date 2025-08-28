<?php

namespace App\Http\Controllers;

use App\Models\Voiture;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VoitureController extends Controller
{
    public function index(){
       $voitures = Voiture::with('marque')->get();
        return $voitures;
    }
     public function store(Request $request){
       $voitures = Voiture::create($request->all());
        return $voitures;
    }
    public function show($id){
       $voiture=Voiture::find($id);
       return $voiture;
    }
   public function destroy($id)
{
    $voiture = Voiture::find($id);

    if (!$voiture) {
        return response()->json([
            'message' => 'Voiture non trouvée'
        ], 404);
    }

    $voiture->delete();

    return response()->json([
        'message' => 'Voiture supprimée avec succès'
    ], 200);
}
public function update($id,Request $request){
    $voiture=Voiture::find($id);
    return $voiture->update($request->all()) ;
}
 public function nemuration(){
        $nemuration=DB::table('voitures')->count();
        return $nemuration;
    }
}
