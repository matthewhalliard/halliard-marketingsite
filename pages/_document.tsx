import { Html, Head, Main, NextScript } from "next/document";
import { HALLIARD3_KEY } from "../lib/halliard3-posthog";
import { UET_TAG_ID } from "../lib/microsoft-uet";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Meta domain verification for halliardmedia.com (Business Manager
            "Halliard"). Must stay in the static <head>. */}
        <meta name="facebook-domain-verification" content="mpjyxp9nhc6ti3hs3idou76vtp7bnw" />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WHNZSG6');`,
          }}
        />
        {/* PostHog: every page reports to Halliard3, the client portal's
            project, so a visitor and the account they sign up as are one
            person. Uncaught errors go to its error tracking too; server
            errors come from instrumentation.ts. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))} }(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture identify alias people.set people.set_once set_config register register_once reset get_distinct_id get_feature_flag on isFeatureEnabled reloadFeatureFlags".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
            posthog.init('${HALLIARD3_KEY}',{api_host:'https://us.i.posthog.com',defaults:'2026-08-30',person_profiles:'identified_only',capture_exceptions:true});`,
          }}
        />
        {/* PostHog's support chat widget hard-codes "Support chat" and
            "Support" in its header; prospects should see who they are talking
            to. Rewrites those labels inside the widget, and only there, each
            time it renders. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var T={'Support chat':'Chat with Halliard','Support':'Halliard'};function fix(){var c=document.getElementById('ph-conversations-widget-container');if(!c)return;var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var t=T[n.nodeValue.trim()];if(t)n.nodeValue=t}}function start(){new MutationObserver(fix).observe(document.body,{childList:true,subtree:true,characterData:true});fix()}document.body?start():document.addEventListener('DOMContentLoaded',start)})();`,
          }}
        />
        {/* Trybe attribution pixel: credits a creator when someone they sent
            signs up. Loads from track.halliardmedia.com, which covers
            client.halliardmedia.com too. Pixel code and store ID are public. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,p,s,u,pl,at){w._trybe=w._trybe||{pixelCode:p,storeId:s,platform:pl,autoTracking:at,customDomain:'track.halliardmedia.com',serviceUrl:'https://prod-trybe-platform-6mi3j.ondigitalocean.app/attribution'};var script=d.createElement('script');script.src=u+'/pixel.js';script.async=true;script.setAttribute('data-pixel-code',p);script.setAttribute('data-store-id',s);script.setAttribute('data-platform',pl);script.setAttribute('data-auto-tracking',at);d.head.appendChild(script);})(window,document,'px_5aa7fea43825','c39cd642-c556-4039-ad81-5b210ae1b21c','https://track.halliardmedia.com','CUSTOM','false');`,
          }}
        />
        {/* Meta Pixel (shared with the Halliard network sites). An inert queue
            until /api/ad-consent says this visitor may be measured: no pixel
            for Global Privacy Control browsers or EEA/UK/Swiss visitors, the
            same rules as Halliard3. Events fired earlier (lib/meta-pixel.ts,
            lib/track.js) queue and are replayed after init; if not allowed
            they are discarded and Meta's script never loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){if(w.fbq)return;var q=[];w.fbq=function(){q.push(arguments)};
            function off(){q.length=0;w.fbq=function(){}}
            if(navigator.globalPrivacyControl)return off();
            fetch('/api/ad-consent',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():{allowed:false}}).then(function(res){
              if(!res||!res.allowed)return off();
              var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              w._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
              var t=d.createElement('script');t.async=!0;t.src='https://connect.facebook.net/en_US/fbevents.js';d.head.appendChild(t);
              n('init','1357860072487371');n('track','PageView');
              for(var i=0;i<q.length;i++)n.apply(null,q[i]);q.length=0;
            }).catch(off)})(window,document);`,
          }}
        />
        {/* Microsoft Ads UET tag, so Bing ads can see visits and sign-up
            clicks. Same consent rules as the Meta Pixel: nothing loads for
            Global Privacy Control browsers or when /api/ad-consent says no.
            Events pushed before that (lib/microsoft-uet.ts) wait in the queue
            and bat.js replays them; if refused they are discarded. Auto SPA
            tracking counts Next.js page changes as page views. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){w.uetq=w.uetq||[];
            function off(){w.uetq={push:function(){}}}
            if(navigator.globalPrivacyControl)return off();
            fetch('/api/ad-consent',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():{allowed:false}}).then(function(res){
              if(!res||!res.allowed)return off();
              var n=d.createElement('script');n.async=1;n.src='https://bat.bing.com/bat.js';
              n.onload=function(){var o={ti:'${UET_TAG_ID}',enableAutoSpaTracking:true};o.q=w.uetq;w.uetq=new UET(o);w.uetq.push('pageLoad')};
              d.head.appendChild(n);
            }).catch(off)})(window,document);`,
          }}
        />
        {/* OpenAI Ads Pixel (oaiq) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(w, d, s, u) {
              if (w.oaiq) return;
              var q = function() { q.q.push(arguments); };
              q.q = [];
              w.oaiq = q;
              var j = d.createElement(s);
              j.async = 1;
              j.src = u;
              var f = d.getElementsByTagName(s)[0];
              f.parentNode.insertBefore(j, f);
            }(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
            oaiq("init", { pixelId: "SCqj8ir7TFB7kcFyvjPFiD" });`,
          }}
        />
        {/* Instantly website visitors (Settings > Website Visitors, domain
            halliardmedia.com): identifies the companies and people who
            visit so they can be followed up in Instantly. Pixel id is public. */}
        <script
          id="vtag-ai-js"
          async
          src="https://r2.leadsy.ai/tag.js"
          data-pid="1DzC8wdaNNRST2odH"
          data-version="062024"
        />
        {/* Snitcher */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(e){"use strict";var t=e&&e.namespace;if(t&&e.profileId&&e.cdn){var i=window[t];if(i&&Array.isArray(i)||(i=window[t]=[]),!i.initialized&&!i._loaded)if(i._loaded)console&&console.warn("[Radar] Duplicate initialization attempted");else{i._loaded=!0;["track","page","identify","group","alias","ready","debug","on","off","once","trackClick","trackSubmit","trackLink","trackForm","pageview","screen","reset","register","setAnonymousId","addSourceMiddleware","addIntegrationMiddleware","addDestinationMiddleware","giveCookieConsent"].forEach((function(e){var a;i[e]=(a=e,function(){var e=window[t];if(e.initialized)return e[a].apply(e,arguments);var i=[].slice.call(arguments);return i.unshift(a),e.push(i),e})})),-1===e.apiEndpoint.indexOf("http")&&(e.apiEndpoint="https://"+e.apiEndpoint),i.bootstrap=function(){var t,i=document.createElement("script");i.async=!0,i.type="text/javascript",i.id="__radar__",i.setAttribute("data-settings",JSON.stringify(e)),i.src=[-1!==(t=e.cdn).indexOf("http")?"":"https://",t,"/releases/latest/radar.min.js"].join("");var a=document.scripts[0];a.parentNode.insertBefore(i,a)},i.bootstrap()}}else"undefined"!=typeof console&&console.error("[Radar] Configuration incomplete")}({"apiEndpoint":"radar.snitcher.com","cdn":"cdn.snitcher.com","namespace":"Snitcher","profileId":"sQzCZMgYd0"});`,
          }}
        />
      </Head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WHNZSG6" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
