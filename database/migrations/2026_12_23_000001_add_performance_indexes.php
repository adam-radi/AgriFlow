<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->index(['user_id', 'created_at'], 'idx_products_user_created');
            $table->index(['is_available', 'created_at'], 'idx_products_available_created');
        });

        Schema::table('harvests', function (Blueprint $table) {
            $table->index(['product_id', 'status'], 'idx_harvests_product_status');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->index(['customer_id', 'created_at'], 'idx_orders_customer_created');
            $table->index(['status', 'created_at'], 'idx_orders_status_created');
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->index(['harvest_id', 'order_id'], 'idx_order_items_harvest_order');
            $table->index('product_id', 'idx_order_items_product');
        });

        Schema::table('payments', function (Blueprint $table) {
            $table->index('status', 'idx_payments_status');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->index(['role', 'farmer_status'], 'idx_users_role_farmer_status');
        });

        Schema::table('purchase_inquiries', function (Blueprint $table) {
            $table->index(['farmer_id', 'status', 'created_at'], 'idx_inquiries_farmer_status_created');
            $table->index(['buyer_id', 'status', 'created_at'], 'idx_inquiries_buyer_status_created');
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex('idx_products_user_created');
            $table->dropIndex('idx_products_available_created');
        });

        Schema::table('harvests', function (Blueprint $table) {
            $table->dropIndex('idx_harvests_product_status');
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->dropIndex('idx_orders_customer_created');
            $table->dropIndex('idx_orders_status_created');
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropIndex('idx_order_items_harvest_order');
            $table->dropIndex('idx_order_items_product');
        });

        Schema::table('payments', function (Blueprint $table) {
            $table->dropIndex('idx_payments_status');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex('idx_users_role_farmer_status');
        });

        Schema::table('purchase_inquiries', function (Blueprint $table) {
            $table->dropIndex('idx_inquiries_farmer_status_created');
            $table->dropIndex('idx_inquiries_buyer_status_created');
        });
    }
};
