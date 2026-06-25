import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.raw('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');
  
  // Custom Enums Setup
  await knex.raw(`CREATE TYPE user_role AS ENUM ('CUSTOMER', 'RESTAURANT_OWNER', 'DRIVER', 'ADMIN');`);
  await knex.raw(`CREATE TYPE order_status AS ENUM ('PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'PICKED_UP', 'DELIVERED', 'CANCELLED');`);
  await knex.raw(`CREATE TYPE payment_status AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED');`);

  // Users Table
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.string('email', 255).notNullable().unique();
    table.string('password_hash', 255).notNullable();
    table.string('full_name', 100).notNullable();
    table.string('phone_number', 20).nullable().unique();
    table.specificType('role', 'user_role').defaultTo('CUSTOMER').notNullable();
    table.boolean('is_verified').defaultTo(false).notNullable();
    table.text('fcm_token').nullable();
    table.timestamps(true, true);
  });

  // Restaurants Table
  await knex.schema.createTable('restaurants', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.uuid('owner_id').references('id').inTable('users').onDelete('SET NULL');
    table.string('name', 255).notNullable();
    table.text('description').nullable();
    table.text('cover_image_url').nullable();
    table.text('address').notNullable();
    table.decimal('latitude', 9, 6).notNullable();
    table.decimal('longitude', 9, 6).notNullable();
    table.boolean('is_active').defaultTo(true).notNullable();
    table.decimal('rating', 2, 1).defaultTo(0.0).notNullable();
    table.timestamps(true, true);
  });

  // Categories Table
  await knex.schema.createTable('categories', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.string('name', 100).notNullable();
    table.text('image_url').nullable();
    table.timestamps(true, true);
  });

  // Menu Items Table
  await knex.schema.createTable('menu_items', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.uuid('restaurant_id').references('id').inTable('restaurants').onDelete('CASCADE').notNullable();
    table.uuid('category_id').references('id').inTable('categories').onDelete('SET NULL');
    table.string('name', 255).notNullable();
    table.text('description').nullable();
    table.decimal('price', 10, 2).notNullable();
    table.text('image_url').nullable();
    table.boolean('is_available').defaultTo(true).notNullable();
    table.timestamps(true, true);
  });

  // Orders Table
  await knex.schema.createTable('orders', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('RESTRICT').notNullable();
    table.uuid('restaurant_id').references('id').inTable('restaurants').onDelete('RESTRICT').notNullable();
    table.text('delivery_address').notNullable();
    table.decimal('delivery_latitude', 9, 6).notNullable();
    table.decimal('delivery_longitude', 9, 6).notNullable();
    table.decimal('total_amount', 10, 2).notNullable();
    table.decimal('delivery_fee', 10, 2).notNullable();
    table.specificType('status', 'order_status').defaultTo('PENDING').notNullable();
    table.timestamps(true, true);
  });

  // Order Items Table
  await knex.schema.createTable('order_items', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.uuid('order_id').references('id').inTable('orders').onDelete('CASCADE').notNullable();
    table.uuid('menu_item_id').references('id').inTable('menu_items').onDelete('RESTRICT').notNullable();
    table.integer('quantity').notNullable();
    table.decimal('price', 10, 2).notNullable();
  });

  // Index Optimizations
  await knex.schema.alterTable('restaurants', (table) => {
    table.index(['latitude', 'longitude'], 'idx_restaurants_geo');
  });
  await knex.schema.alterTable('orders', (table) => {
    table.index(['user_id'], 'idx_orders_user');
    table.index(['status'], 'idx_orders_status');
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('order_items');
  await knex.schema.dropTableIfExists('orders');
  await knex.schema.dropTableIfExists('menu_items');
  await knex.schema.dropTableIfExists('categories');
  await knex.schema.dropTableIfExists('restaurants');
  await knex.schema.dropTableIfExists('users');
  await knex.raw('DROP TYPE IF EXISTS payment_status;');
  await knex.raw('DROP TYPE IF EXISTS order_status;');
  await knex.raw('DROP TYPE IF EXISTS user_role;');
}