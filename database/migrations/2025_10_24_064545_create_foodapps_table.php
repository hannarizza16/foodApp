<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('foodapps', function (Blueprint $table) {
        $payments = ['cash', 'credit card'];
        $dining_options = ['dine in', 'take out'];

            $table->id();
            $table->string('name');
            $table->integer('quantity');
            $table->string('order');
            $table->enum('dining_option' ,$dining_options);
            $table->enum("payment", $payments);
            $table->timestamp('date');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('foodapps');
    }
};
