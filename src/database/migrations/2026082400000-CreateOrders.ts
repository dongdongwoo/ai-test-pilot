import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateOrders2026082400000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'orders',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'unit_price',
            type: 'numeric',
            precision: 20,
            scale: 10,
          },
          {
            name: 'quantity',
            type: 'numeric',
            precision: 20,
            scale: 10,
          },
          {
            name: 'total_amount',
            type: 'numeric',
            precision: 40,
            scale: 20,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
          },
        ],
        checks: [
          {
            name: 'CHK_orders_unit_price_positive',
            expression: '"unit_price" > 0',
          },
          {
            name: 'CHK_orders_quantity_positive',
            expression: '"quantity" > 0',
          },
          {
            name: 'CHK_orders_total_amount_consistent',
            expression: '"total_amount" = "unit_price" * "quantity"',
          },
        ],
      }),
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('orders');
  }
}
