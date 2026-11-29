import {NextResponse,type NextRequest} from 'next/server';
import {LOCALE_COOKIE} from './lib/i18n';

export function proxy(request:NextRequest){
 // Repair the legacy social share URL before handling language preferences.
 if(/^\/travaux(?:%e2%81%a0%ef%bf%bc|\u2060\ufffc)\/?$/i.test(request.nextUrl.pathname)){
  const destination=request.nextUrl.clone();
  destination.pathname='/travaux';
  return NextResponse.redirect(destination,308);
 }
 const requested=request.nextUrl.pathname==='/travaux'?request.nextUrl.searchParams.get('lang'):null;
 const current=request.cookies.get(LOCALE_COOKIE)?.value;
 if(current==='nl'||current==='en'||current==='fr')return NextResponse.next();
 if(requested!=='nl'&&requested!=='en'&&requested!=='fr')return NextResponse.next();
 const destination=request.headers.get('sec-fetch-dest');
 if(request.method!=='GET'||(destination?destination!=='document':!request.headers.get('accept')?.includes('text/html')))return NextResponse.next();
 const locale=requested;
 // Replace only the language preference; leave sign-in and management cookies intact.
 const headers=new Headers(request.headers);
 const cookies=(headers.get('cookie')??'').split(';').filter(value=>value.trim()&&value.trim().split('=')[0]!==LOCALE_COOKIE);
 headers.set('cookie',[...cookies,`${LOCALE_COOKIE}=${locale}`].join('; '));
 const response=NextResponse.next({request:{headers}});
 response.cookies.set(LOCALE_COOKIE,locale,{path:'/',sameSite:'lax',secure:request.nextUrl.protocol==='https:'});
 response.headers.set('Cache-Control','private, no-store');
 return response;
}

export const config={matcher:['/((?!api|_next|.*\\..*).*)']};
