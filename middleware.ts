import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
// Order: URL, then cookie, then browser language, then English
export default createMiddleware(routing);
export const config = {matcher: '/((?!api|_next|.*\\..*).*)'};
