export type AnalyticsEventName =
  | 'page_view'
  | 'click_instagram'
  | 'click_whatsapp'
  | 'click_email'
  | 'click_result'
  | 'start_quiz'
  | 'finish_quiz'
  | 'click_scheduling'
  | 'click_mentoring'
  | 'click_about'
  | 'click_google_reviews';

interface AnalyticsConfig {
  /** Mantido desativado até que identificadores e consentimento sejam configurados */
  enabled: boolean;
  consentGranted: boolean;
  ga4MeasurementId?: string;
  metaPixelId?: string;
  gtmContainerId?: string;
}

/**
 * Configuração centralizada para futura integração com GA4, Meta Pixel e GTM.
 * Nunca transmita nomes, respostas de questionário ou interesses clínicos específicos.
 */
export const analyticsConfig: AnalyticsConfig = {
  enabled: false,
  consentGranted: false,
  ga4MeasurementId: undefined,
  metaPixelId: undefined,
  gtmContainerId: undefined,
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  safeMetadata?: { page_path?: string; source?: string },
): void {
  if (!analyticsConfig.enabled || !analyticsConfig.consentGranted) {
    return;
  }

  const payload: Record<string, string> = {};
  if (safeMetadata?.page_path) {
    payload.page_path = safeMetadata.page_path;
  }
  if (safeMetadata?.source) {
    payload.source = safeMetadata.source;
  }

  if (analyticsConfig.ga4MeasurementId && typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  if (analyticsConfig.metaPixelId && typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, payload);
  }

  if (analyticsConfig.gtmContainerId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}
