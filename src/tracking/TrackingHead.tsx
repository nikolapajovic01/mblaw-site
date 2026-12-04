import { trackingConfig } from "./tracking.config";
import { CONSENT_COOKIE, CONSENT_VERSION } from "./consent";

/**
 * Google Consent Mode v2 defaults. Rendered as the first thing in <body>, so it runs
 * before any Google tag. A returning visitor's stored choice is applied right away.
 * Only rendered when tracking is enabled (production).
 */
export default function TrackingHead() {
  if (!trackingConfig.ga4MeasurementId) return null;

  const code = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
try{var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));if(c&&c.v===${CONSENT_VERSION}){var a=c.analytics?'granted':'denied',k=c.marketing?'granted':'denied';gtag('consent','update',{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k});}}}catch(e){}`;

  return <script id="evolio-consent-default" dangerouslySetInnerHTML={{ __html: code }} />;
}
