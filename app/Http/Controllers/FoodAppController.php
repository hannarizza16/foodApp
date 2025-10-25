<?php

namespace App\Http\Controllers;

use App\Models\FoodApp;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class FoodAppController extends Controller
{
   public function validator (Request $request){
        $payments = ['cash', 'credit card'];
        $dining_options = ['dine in', 'take out'];

    return $request->validate([
        'name'=> 'string|required',
        'quantity' => 'numeric|required',
        'order' => 'string|required',
        'payment' => ['required', Rule::in($payments)],
        'dining_option' => ['required', Rule::in($dining_options)],
        'date' => 'required|date' 

    ]);

   }
    public function index()
    {   
        return Inertia::render('foodapp/dashboard', [
            'foods' => FoodApp::all()
        ]);
    }

    public function create()
    {
        return Inertia::render('foodapp/inputform');
    }

    public function store(Request $request)
    {
        // dd($request->all());

        // in storing -> validate , condition? , create , re_route.
        // 1. validation 
        $validated = $this->validator($request);
        // 2. condition : optional
        // 3. create 
        FoodApp::create($validated);
        // 4. rerouting after creating 

        return to_route('food.index')->with('success', 'Food Item Saved Successfully');
    }

    public function show(string $id)
    {
        return Inertia::render('food/show',[
            'food' => FoodApp::findOrFail($id)
        ]); 
    }

    public function edit(string $id)
    {
        return Inertia::render('food/edit', [
            'food' => FoodApp::findOrFail($id)

        ]);
    }
    // Request is the incoming data from front end  
    public function update(Request $request, FoodApp $food)
    {
        $validated = $this->validator($request);
        $food->update($validated);

        return to_route('food.index');
    }

    
    public function destroy(string $id)
    {
        $food = FoodApp::find($id);
        $food->delete();

    }
}
