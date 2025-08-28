<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Voiture extends Model
{
    use HasFactory;
    protected $fillable=[
        "marque_id","modele","annee","couleur","prix","disponible"
    ];
    public function marque(){
        return $this->belongsTo(Marque::class,"marque_id");
    }
}
