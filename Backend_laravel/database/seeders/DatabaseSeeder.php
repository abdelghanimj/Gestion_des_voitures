<?php

namespace Database\Seeders;
use App\Models\Marque;
use App\Models\Voiture;
use App\Models\Client;
use App\Models\Location;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
      // Créer 5 marques
        Marque::factory(5)->create();

        // Créer 20 voitures liées aux marques
        Voiture::factory(20)->create();

        // Créer 10 clients
        Client::factory(10)->create();

        // Créer 15 locations aléatoires
        Location::factory(15)->create();
    }
}
