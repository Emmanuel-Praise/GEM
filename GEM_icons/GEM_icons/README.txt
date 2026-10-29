HTML <head> snippet:
<link rel="icon" href="/favicon/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png">
<link rel="apple-touch-icon" href="/ios/AppIcon-180x180.png">
<link rel="manifest" href="/manifest.json">

manifest.json icons:
"icons":[
 {"src":"/pwa/icon-192x192.png","sizes":"192x192","type":"image/png","purpose":"any"},
 {"src":"/pwa/icon-512x512.png","sizes":"512x512","type":"image/png","purpose":"any"},
 {"src":"/pwa/maskable-192x192.png","sizes":"192x192","type":"image/png","purpose":"maskable"},
 {"src":"/pwa/maskable-512x512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]

Notes: iOS, Play Store and maskable icons use a solid black background because those platforms don't allow transparency. All others are transparent.
