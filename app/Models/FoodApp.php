<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FoodApp extends Model
{
    use HasFactory;

    protected $table = "foodapps";
    protected $fillable = [
        "name","quantity","order","payment","dining_option","date",
    ];
}
