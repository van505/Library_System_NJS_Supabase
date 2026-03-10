import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const table = url.searchParams.get('table') ?? 'books';

  const { data, error } = await supabase.from(table).select('*').limit(1);

  return NextResponse.json({
    ok: !error,
    table,
    data,
    error: error
      ? {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        }
      : null,
  });
}

