import {getRequestConfig} from 'next-intl/server';
 
export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;
 
  // Validate that the incoming `locale` parameter is valid
  if (!locale || !['en', 'ka'].includes(locale)) {
    return locale = 'ka';
  }
 
  return {
    locale,
    messages: (await import(`../content/${locale}.json`)).default
  };
});