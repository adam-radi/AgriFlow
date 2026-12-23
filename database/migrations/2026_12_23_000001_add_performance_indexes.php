<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->index(['role', 'farmer_status'], 'users_role_farmer_status_idx');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->index(['is_available', 'created_at'], 'products_available_created_idx');
            $table->index(['user_id', 'created_at'], 'products_user_created_idx');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->index(['customer_id', 'created_at'], 'orders_customer_created_idx');
            $table->index(['status', 'created_at'], 'orders_status_created_idx');
        });

        Schema::table('payments', function (Blueprint $table) {
            $table->index('status', 'payments_status_idx');
        });

        Schema::table('delivery_groups', function (Blueprint $table) {
            $table->index(['delivery_user_id', 'created_at'], 'delivery_groups_user_created_idx');
            $table->index(['zone', 'delivery_date', 'status'], 'delivery_groups_zone_date_status_idx');
        });

        Schema::table('purchase_inquiries', function (Blueprint $table) {
            $table->index(['farmer_id', 'status', 'created_at'], 'inquiries_farmer_status_created_idx');
            $table->index(['buyer_id', 'status', 'created_at'], 'inquiries_buyer_status_created_idx');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex('users_role_farmer_status_idx');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex('products_available_created_idx');
            $table->dropIndex('products_user_created_idx');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->dropIndex('orders_customer_created_idx');
            $table->dropIndex('orders_status_created_idx');
        });

        Schema::table('payments', function (Blueprint $table) {
            $table->dropIndex('payments_status_idx');
        });

        Schema::table('delivery_groups', function (Blueprint $table) {
            $table->dropIndex('delivery_groups_user_created_idx');
            $table->dropIndex('delivery_groups_zone_date_status_idx');
        });

        Schema::table('purchase_inquiries', function (Blueprint $table) {
            $table->dropIndex('inquiries_farmer_status_created_idx');
            $table->dropIndex('inquiries_buyer_status_created_idx');
        });
    }
};
