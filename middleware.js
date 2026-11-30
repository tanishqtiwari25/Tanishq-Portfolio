import {NextResponse} from 'next/server';
import {projectFromHost} from './lib/demos.mjs';
export function middleware(request){
 const id=projectFromHost(request.headers.get('host'));
 if(!id)return NextResponse.next();
 const path=request.nextUrl.pathname;
 // A demo host serves only its own sandbox, never production APIs or other projects.
 if(path.startsWith('/api/')||path.startsWith('/work/')||(path.startsWith('/demo/')&&path!==`/demo/${id}`))return new NextResponse('Not available in this demo.',{status:404});
 if(path==='/'){const url=request.nextUrl.clone();url.pathname=`/demo/${id}`;return NextResponse.rewrite(url,{headers:{'X-Robots-Tag':'noindex, nofollow'}});}
 return NextResponse.next();
}
export const config={matcher:['/((?!_next|favicon.ico|images|fonts).*)']};
