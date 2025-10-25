<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\FoodApp>
 */
class FoodAppFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $payments = ['cash', 'credit card'];
        $dining_options = ['dine in', 'take out'];
        return [
            'name' => fake()->name(),
            'quantity' => fake()->numberBetween(1,10),
            'order' => fake()->sentence(3),
            'payment' => fake()->randomElement($payments),
            'dining_option' => fake()->randomElement($dining_options),
            'date' => fake()->date()
        ];
    }
}
