<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Marque;

class VoitureFactory extends Factory
{
    public function definition(): array
    {
        return [
            'marque_id' => Marque::inRandomOrder()->first()?->id ?? Marque::factory(),
            'modele' => $this->faker->word,
            'annee' => $this->faker->numberBetween(2000, 2025),
            'couleur' => $this->faker->safeColorName,
            'prix' => $this->faker->randomFloat(2, 10000, 80000),
            'disponible' => $this->faker->boolean(80), // 80% dispo
        ];
    }
}
