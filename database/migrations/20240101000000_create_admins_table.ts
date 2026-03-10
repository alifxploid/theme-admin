import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("admins", (table) => {
    table.bigIncrements("id").primary();
    table.string("email", 255).notNullable().unique();
    table.string("password_hash", 255).notNullable();
    table.string("name", 100).notNullable();
    table.boolean("is_active").notNullable().defaultTo(true);
    table.timestamp("last_login_at").nullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());

    table.charset('utf8mb4');
    table.collate('utf8mb4_unicode_ci');
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("admins");
}
