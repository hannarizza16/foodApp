<?php

namespace App\Http\Controllers;

use App\Models\FoodApp;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class Food extends Controller
{
   
    public function index()
    {
        return Inertia::render("food/index", [
            'foods' => FoodApp::all()
        ]);
    }

    
    public function create()
    {
        return Inertia::render('food/create');
    }

    public function store(Request $request)
    {
        //validate
        $validated = $request->validate([
            'name' => 'required|string',
            'quantity' => 'required|integer',
            'order' => 'string|required',
            'payment' => ['required' , Rule::in(['cash', 'credit card', 'gcash'])],
            'dining_options' => ['required' , Rule::in(['dine in', 'take out'])],
            'date' => 'required|date'
        ]);

        $food = FoodApp::create($validated);

        return to_route('food.index');
    }

 
    public function show(string $id)
    {
        return Inertia::render('food/show', [
            'food' => FoodApp::find($id)
        ]);
    }

    public function edit(string $id)
    {
         return Inertia::render('food/edit', [
            'food' => FoodApp::find($id)
        ]);
    }

   
    public function update(Request $request, FoodApp $food)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'quantity' => 'required|integer',
            'order' => 'string|required',
            'payment' => ['required' , Rule::in(['cash', 'credit card', 'gcash'])],
            'dining_options' => ['required' , Rule::in(['dine in', 'take out'])],
            'date' => 'required|date'
        ]);
        $food->update($validated);

        return to_route('food.index');

    }

    
    public function destroy(string $id)
    {
        $food = FoodApp::find($id);
        $food->delete();
    }
}
