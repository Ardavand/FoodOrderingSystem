import { NextResponse, NextRequest } from "next/server";

export const middleware = async (request: NextRequest) => {
    const token = request.cookies.get("token")?.value;
    const role  = request.cookies.get("role")?.value;
    const { pathname } = request.nextUrl;

    // Jika pengguna mencoba mengakses halaman root, arahkan ke login
    if (request.nextUrl.pathname === "/" ) {
        const redirectAdmin = request.nextUrl.clone()
        redirectAdmin.pathname = "/login"
        return NextResponse.redirect(redirectAdmin)
    }

    // Cek apakah pengguna mencoba mengakses halaman manager
   if (request.nextUrl.pathname.startsWith('/manager')) {
    // Jika tidak ada token atau role, arahkan ke halaman login
    if (!token || !role) {
        const redirectAdmin = request.nextUrl.clone();
        redirectAdmin.pathname = "/login";
        return NextResponse.redirect(redirectAdmin);
    }

    // Jika role bukan MANAGER, arahkan ke halaman login
    if (role !== "MANAGER") {
        const redirectAdmin = request.nextUrl.clone();
        redirectAdmin.pathname = "/login";
        return NextResponse.redirect(redirectAdmin);
    }

    // Jika semua cek berhasil, lanjutkan ke halaman yang diminta
    return NextResponse.next();
}

if (request.nextUrl.pathname.startsWith('/cashier')) {
    // Jika tidak ada token atau role, arahkan ke halaman login
    if (!token || !role) {
        const redirectAdmin = request.nextUrl.clone();
        redirectAdmin.pathname = "/login";
        return NextResponse.redirect(redirectAdmin);
    }

    // Jika role bukan MANAGER, arahkan ke halaman login
    if (role !== "CASHIER") {
        const redirectAdmin = request.nextUrl.clone();
        redirectAdmin.pathname = "/login";
        return NextResponse.redirect(redirectAdmin);
    }

    // Jika semua cek berhasil, lanjutkan ke halaman yang diminta
    return NextResponse.next();
}
}

//     return NextResponse.next();
    
// }

//     export const config = {
//         matcher: [
//             "/manager/:path*",
//             "/"
//         ]
//     }