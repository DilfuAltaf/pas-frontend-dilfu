import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Middleware berjalan di sisi server, jadi kita hanya bisa membaca Cookies.
  // Kita akan membaca token dari cookies yang sudah disinkronkan dari halaman login.
  const token = request.cookies.get('token')?.value;

  // Jika tidak ada token dan user mencoba mengakses dashboard, tendang ke login
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Jika ada token, izinkan lanjut ke dashboard
  return NextResponse.next();
}

// Tentukan rute mana saja yang mau diproteksi oleh middleware ini
export const config = {
  matcher: ['/dashboard/:path*'],
};
