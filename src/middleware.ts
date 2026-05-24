import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';
import getOrCreateDb from './models/server/dbSetup';
import getOrCreateStorage from './models/server/storageSetup';

export async function middleware (request:NextRequest){
    await Promise.all([
        getOrCreateDb(),
        getOrCreateStorage()
    ]); // this make sure whenver the login or homepage is being served our database is connected and stored as instance if already created else create it and store its instance 
    return NextResponse.next([]); // move on to next middleware or keep doing its regular stuff
}

export const config={
    /* make sure that the middleware don't run  whenever the request path matches the following ones 
    -api,
    -_next/stati
    -_next/image
    - favicon.com
    */
    matcher:[
        "/((?!api|_next/static|_next/image|favicon.ico).*)"
    ]
}