#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/bcb5eeb7ebbff400fcccbf58e7c04d9ad5e5cf19b26d8cb2e70eeb2e9dce89d0/contract';
import endContract from '../../snapshots/bcb5eeb7ebbff400fcccbf58e7c04d9ad5e5cf19b26d8cb2e70eeb2e9dce89d0/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'cart_items',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('quantity', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('user_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('variant_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'categories',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'messages',
        columns: [
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('recommended_skus', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('sender', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sku_num', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('user_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'messages_recommended_skus_elem_not_null_3360d105',
            sql`array_position("recommended_skus", NULL) IS NULL`,
          ),
          checkExpression(
            'messages_sender_check_57e348ab',
            sql`"sender" IN ('USER', 'SELLER', 'AI')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'notifications',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('is_read', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('message', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('user_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'notifications_type_check_f150cba7',
            sql`"type" IN ('INVOICE', 'SHIP', 'SELLER', 'STOCK')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'order_items',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('order_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('quantity', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('sku_num', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('unit_price', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('variant_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'orders',
        columns: [
          col('buyer_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shipping_address', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shipping_fee', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('shop_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('subtotal_amount', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('total_amount', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'orders_status_check_45b728e5',
            sql`"status" IN ('PENDING', 'CONFIRMED', 'SHIPPING', 'DONE', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'payments',
        columns: [
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('invoice_sent_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('method', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('order_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paid_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('UNPAID'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('stripe_session_id', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'payments_method_check_bcbaf935',
            sql`"method" IN ('COD', 'STRIPE_CARD')`,
          ),
          checkExpression(
            'payments_status_check_86e3d428',
            sql`"status" IN ('UNPAID', 'PAID', 'FAILED', 'REFUNDED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'product_variants',
        columns: [
          col('color', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fit_type', 'text', {
            notNull: true,
            default: lit('REGULAR'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('max_height_cm', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('max_weight_kg', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('min_height_cm', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('min_weight_kg', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('price', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('product_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('size', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sku_num', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('stock', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'product_variants_fit_type_check_892d562e',
            sql`"fit_type" IN ('SLIM', 'REGULAR', 'OVERSIZED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'products',
        columns: [
          col('base_price', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('category_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('image_urls', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('is_active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shop_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sku_num', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'products_image_urls_elem_not_null_09f09dcd',
            sql`array_position("image_urls", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'shipments',
        columns: [
          col('carrier', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('order_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shipping_fee', 'numeric(12,2)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/numeric-bignumber@1',
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('tracking_code', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'shipments_carrier_check_fc5db464',
            sql`"carrier" IN ('SPX', 'VIETTEL_POST', 'GHN')`,
          ),
          checkExpression(
            'shipments_status_check_0261ac3d',
            sql`"status" IN ('PENDING', 'PICKED', 'TRANSIT', 'DELIVERED', 'RETURNED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'shops',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('owner_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'shops_status_check_71c46217',
            sql`"status" IN ('PENDING', 'APPROVED', 'SUSPENDED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('address', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('auth0_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('avatar_url', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('is_banned', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('BUYER'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('users_role_check_95c8e3a1', sql`"role" IN ('BUYER', 'SELLER', 'ADMIN')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'cart_items',
        constraint: 'cart_items_user_id_variant_id_key',
        columns: ['user_id', 'variant_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'categories',
        constraint: 'categories_slug_key',
        columns: ['slug'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'payments',
        constraint: 'payments_order_id_key',
        columns: ['order_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'payments',
        constraint: 'payments_stripe_session_id_key',
        columns: ['stripe_session_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'product_variants',
        constraint: 'product_variants_sku_num_key',
        columns: ['sku_num'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'products',
        constraint: 'products_sku_num_key',
        columns: ['sku_num'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'shipments',
        constraint: 'shipments_order_id_key',
        columns: ['order_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'shops',
        constraint: 'shops_owner_id_key',
        columns: ['owner_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_auth0_id_key',
        columns: ['auth0_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'cart_items',
        index: 'cart_items_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'cart_items',
        index: 'cart_items_variant_id_idx_4a7fac73',
        columns: ['variant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'messages',
        index: 'messages_sku_num_idx_615b66ba',
        columns: ['sku_num'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'messages',
        index: 'messages_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'notifications',
        index: 'notifications_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'order_items',
        index: 'order_items_order_id_idx_39ad19ad',
        columns: ['order_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'order_items',
        index: 'order_items_variant_id_idx_4a7fac73',
        columns: ['variant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_buyer_id_idx_a09525cc',
        columns: ['buyer_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_shop_id_idx_5d76154e',
        columns: ['shop_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'product_variants',
        index: 'product_variants_product_id_idx_22a2b7d2',
        columns: ['product_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_category_id_idx_da7213d4',
        columns: ['category_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_shop_id_idx_5d76154e',
        columns: ['shop_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'cart_items',
        foreignKey: {
          name: 'cart_items_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'cart_items',
        foreignKey: {
          name: 'cart_items_variant_id_fkey',
          columns: ['variant_id'],
          references: { schema: 'public', table: 'product_variants', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'messages',
        foreignKey: {
          name: 'messages_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'notifications',
        foreignKey: {
          name: 'notifications_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'order_items',
        foreignKey: {
          name: 'order_items_order_id_fkey',
          columns: ['order_id'],
          references: { schema: 'public', table: 'orders', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'order_items',
        foreignKey: {
          name: 'order_items_variant_id_fkey',
          columns: ['variant_id'],
          references: { schema: 'public', table: 'product_variants', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'orders',
        foreignKey: {
          name: 'orders_buyer_id_fkey',
          columns: ['buyer_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'orders',
        foreignKey: {
          name: 'orders_shop_id_fkey',
          columns: ['shop_id'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'payments',
        foreignKey: {
          name: 'payments_order_id_fkey',
          columns: ['order_id'],
          references: { schema: 'public', table: 'orders', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'product_variants',
        foreignKey: {
          name: 'product_variants_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_category_id_fkey',
          columns: ['category_id'],
          references: { schema: 'public', table: 'categories', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_shop_id_fkey',
          columns: ['shop_id'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'shipments',
        foreignKey: {
          name: 'shipments_order_id_fkey',
          columns: ['order_id'],
          references: { schema: 'public', table: 'orders', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'shops',
        foreignKey: {
          name: 'shops_owner_id_fkey',
          columns: ['owner_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
