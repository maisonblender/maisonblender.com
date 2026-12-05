import Script from "next/script";

const GA_MEASUREMENT_ID = "G-27QXGGLZ07";

// Moet vóór elke dataLayer-push draaien: bij opt-out ("Ook geen cookieloze meting")
// mag er geen gtag-stub, geen consent default en geen gtag.js op de pagina komen.
const READ_OPT_OUT = `
  var mbOptOut = false;
  try {
    var mbConsent = JSON.parse(localStorage.getItem('mb_cookie_consent') || 'null');
    mbOptOut = !!(mbConsent && mbConsent.measurementOptOut === true);
  } catch (e) {}
`;

export default function GoogleAnalytics() {
  return (
    <>
      <Script id="google-consent-defaults" strategy="beforeInteractive">
        {`
          ${READ_OPT_OUT}
          if (mbOptOut) {
            window['ga-disable-${GA_MEASUREMENT_ID}'] = true;
          } else {
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){dataLayer.push(arguments);};
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500
            });
          }
        `}
      </Script>
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          ${READ_OPT_OUT}
          if (!mbOptOut) {
            var mbGtagScript = document.createElement('script');
            mbGtagScript.async = true;
            mbGtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
            document.head.appendChild(mbGtagScript);
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){dataLayer.push(arguments);};
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          }
        `}
      </Script>
    </>
  );
}
