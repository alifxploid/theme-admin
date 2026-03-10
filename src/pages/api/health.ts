import type { APIRoute } from 'astro';
import db from '../../lib/db';

export const GET: APIRoute = async () => {
  try {
    // Test simple query to ensure DB is connected
    const result = await db.raw('SELECT 1 + 1 AS result');
    return new Response(JSON.stringify({
      status: 'success',
      message: 'Database connected successfully',
      data: result[0]
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return new Response(JSON.stringify({
      status: 'error',
      message: 'Failed to connect to database',
      error: error instanceof Error ? error.message : String(error)
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};
