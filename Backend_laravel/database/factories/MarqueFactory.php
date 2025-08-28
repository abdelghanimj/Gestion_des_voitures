<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class MarqueFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nom' => $this->faker->company, // ex : Toyota, BMW
            'pays' => $this->faker->country,
        ];
    }
}
