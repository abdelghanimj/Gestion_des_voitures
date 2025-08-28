<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Voiture;
use App\Models\Client;

class LocationFactory extends Factory
{
    public function definition(): array
    {
        $dateDebut = $this->faker->dateTimeBetween('-1 month', 'now');
        $dateFin = (clone $dateDebut)->modify('+'.rand(1,10).' days');

        return [
            'voiture_id' => Voiture::inRandomOrder()->first()?->id ?? Voiture::factory(),
            'client_id' => Client::inRandomOrder()->first()?->id ?? Client::factory(),
            'date_debut' => $dateDebut,
            'date_fin' => $dateFin,
            'prix_total' => $this->faker->randomFloat(2, 500, 5000),
            'statut' => $this->faker->randomElement(['réservé', 'en_cours', 'terminé']),
        ];
    }
}
