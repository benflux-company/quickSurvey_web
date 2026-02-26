import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const isAuthed = !!req.nextauth.token;

    // Si l'utilisateur est à la racine '/', on le redirige intelligemment
    if (pathname === "/") {
      if (isAuthed) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      return NextResponse.redirect(new URL("/connexion", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        // On ne demande l'auth que pour le dashboard et les sondages
        if (pathname.startsWith("/dashboard") || pathname.startsWith("/sondages")) {
          return !!token;
        }
        return true;
      },
    },
  }
);

export const config = { 
  matcher: ["/", "/dashboard/:path*", "/sondages/:path*"] 
};