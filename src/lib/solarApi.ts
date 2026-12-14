export const DEFAULT_WEBHOOK_URL = 'https://aina1.app.n8n.cloud/webhook/solar-system';
const WEBHOOK_STORAGE_KEY = 'solarflow_webhook_url';

// Ignore any previously saved webhook URL from prior sessions on load
try {
  window.localStorage.removeItem(WEBHOOK_STORAGE_KEY);
} catch {
  // Ignore storage access errors
}

export interface ChatbotResponse {
  reply: string;
}

export interface CalculatorRoofPayload {
  action: 'calculator';
  mode: 'roof';
  roof_length: number;
  roof_width: number;
}

export interface CalculatorAcPayload {
  action: 'calculator';
  mode: 'ac';
  ac_count: number;
}

export type CalculatorPayload = CalculatorRoofPayload | CalculatorAcPayload;

export interface CalculatorResult {
  panels_count: number;
  system_kw: number | string;
  daily_units: number | string;
  estimated_budget: string;
}

export interface BookVisitPayload {
  action: 'book_visit';
  customer_name: string;
  phone: string;
  city: string;
  preferred_date: string;
  details: string;
  panels_count: number;
  estimated_budget: string;
}

export interface BookVisitResult {
  success: boolean;
  message: string;
  booking_id: string;
}

export function getWebhookUrl(): string {
  try {
    const saved = window.localStorage.getItem(WEBHOOK_STORAGE_KEY);
    if (saved && saved.trim().length > 0) {
      return saved.trim();
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_WEBHOOK_URL;
}

export function setWebhookUrl(url: string): string {
  const cleaned = url.trim() || DEFAULT_WEBHOOK_URL;
  try {
    window.localStorage.setItem(WEBHOOK_STORAGE_KEY, cleaned);
  } catch {
    // Ignore storage access errors
  }
  return cleaned;
}

export function resetWebhookUrl(): string {
  try {
    window.localStorage.removeItem(WEBHOOK_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_WEBHOOK_URL;
}

async function postToWebhook<TResponse>(payload: unknown): Promise<TResponse> {
  const endpoint = getWebhookUrl();

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(endpoint);
  } catch {
    throw new Error('The configured webhook URL is not a valid URL. Check Webhook Settings in the footer.');
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 25000);

  let response: Response;
  try {
    response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    window.clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The solar service took too long to respond. Please try again in a moment.');
    }
    throw new Error(
      'Unable to reach the SolarFlow webhook endpoint. This may be due to a network interruption or CORS restriction on the webhook server.'
    );
  } finally {
    window.clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `SolarFlow webhook returned status ${response.status}${errText ? `: ${errText.slice(0, 140)}` : ''}.`
    );
  }

  let rawData: unknown;
  try {
    rawData = await response.json();
  } catch {
    throw new Error('The webhook responded, but did not return valid JSON.');
  }

  // Some n8n Respond-to-Webhook workflows wrap objects in a 1-element array
  const normalized = Array.isArray(rawData) ? rawData[0] : rawData;
  if (!normalized || typeof normalized !== 'object') {
    throw new Error('Unexpected response format received from the solar automation webhook.');
  }

  return normalized as TResponse;
}

export async function sendChatbotMessage(message: string): Promise<ChatbotResponse> {
  const data = await postToWebhook<Partial<ChatbotResponse>>({
    action: 'chatbot',
    message,
  });

  if (typeof data.reply !== 'string' || data.reply.trim().length === 0) {
    throw new Error('The AI assistant endpoint returned an incomplete response (missing "reply").');
  }

  return { reply: data.reply };
}

export async function calculateSolarSystem(payload: CalculatorPayload): Promise<CalculatorResult> {
  const data = await postToWebhook<Record<string, unknown>>(payload);

  const panelsRaw = data.panels_count;
  const systemKwRaw = data.system_kw;
  const dailyUnitsRaw = data.daily_units;
  const budgetRaw = data.estimated_budget;

  const missing: string[] = [];
  if (panelsRaw === undefined || panelsRaw === null || panelsRaw === '') missing.push('panels_count');
  if (systemKwRaw === undefined || systemKwRaw === null || systemKwRaw === '') missing.push('system_kw');
  if (dailyUnitsRaw === undefined || dailyUnitsRaw === null || dailyUnitsRaw === '') missing.push('daily_units');
  if (budgetRaw === undefined || budgetRaw === null || String(budgetRaw).trim() === '') missing.push('estimated_budget');

  if (missing.length > 0) {
    throw new Error(
      `The calculator response is missing required field${missing.length > 1 ? 's' : ''}: ${missing.join(', ')}.`
    );
  }

  const parsedPanels = Number(panelsRaw);
  if (!Number.isFinite(parsedPanels) || parsedPanels < 0) {
    throw new Error('The calculator returned an invalid panels_count value.');
  }

  return {
    panels_count: Math.round(parsedPanels),
    system_kw: typeof systemKwRaw === 'number' || typeof systemKwRaw === 'string' ? systemKwRaw : String(systemKwRaw),
    daily_units: typeof dailyUnitsRaw === 'number' || typeof dailyUnitsRaw === 'string' ? dailyUnitsRaw : String(dailyUnitsRaw),
    estimated_budget: String(budgetRaw),
  };
}

export async function bookEngineerVisit(payload: BookVisitPayload): Promise<BookVisitResult> {
  const data = await postToWebhook<Record<string, unknown>>(payload);

  if (data.success !== true) {
    const serverMsg = typeof data.message === 'string' && data.message.trim() ? data.message : '';
    throw new Error(
      serverMsg || 'Booking was not confirmed by the server (success was not true).'
    );
  }

  const message =
    typeof data.message === 'string' && data.message.trim().length > 0
      ? data.message
      : 'Your engineer site visit has been scheduled.';
  const bookingId =
    typeof data.booking_id === 'string' || typeof data.booking_id === 'number'
      ? String(data.booking_id)
      : '';

  if (!bookingId) {
    throw new Error('Booking succeeded but no booking_id was returned by the server.');
  }

  return {
    success: true,
    message,
    booking_id: bookingId,
  };
}
