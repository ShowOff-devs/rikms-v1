# rikms.v1 - Command Cheat Sheet

## Daily development

```bash
composer run dev
```

Runs the local development stack for this Laravel project.

## Frontend (UI)

```bash
npm run dev
```

Build/watch frontend assets while you work.

```bash
npm run build
```

Build production-ready frontend assets.

## Database migrations

Create a migration:

```bash
php artisan make:migration create_posts_table --no-interaction
```

Run pending migrations:

```bash
php artisan migrate
```

Rollback the last migration batch:

```bash
php artisan migrate:rollback
```

Reset database and reseed:

```bash
php artisan migrate:fresh --seed
```

## Migration naming templates

Use clear, consistent names:

- `create_<plural_table_name>_table`
  - Example: `create_orders_table`
- `add_<column_name>_to_<plural_table_name>_table`
  - Example: `add_status_to_orders_table`
- `drop_<column_name>_from_<plural_table_name>_table`
  - Example: `drop_status_from_orders_table`
- `rename_<old_column_name>_to_<new_column_name>_on_<plural_table_name>_table`
  - Example: `rename_total_to_grand_total_on_orders_table`
- `rename_<old_table_name>_to_<new_table_name>_table`
  - Example: `rename_order_items_to_line_items_table`

## Testing

Run the minimum targeted tests while developing:

```bash
php artisan test --compact --filter=YourTestName
```

Run a specific test file:

```bash
php artisan test --compact tests/Feature/ExampleTest.php
```

## Formatting (PHP)

If you changed PHP files, format them:

```bash
vendor/bin/pint --dirty --format agent
```

