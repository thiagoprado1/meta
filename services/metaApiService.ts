import { MetaEvent } from '../types';

const API_VERSION = 'v19.0';

// Helper to send events in batches
async function sendBatch(pixelId: string, apiToken: string, batch: MetaEvent[]) {
  const url = `https://graph.facebook.com/${API_VERSION}/${pixelId}/events?access_token=${apiToken}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      data: batch,
      // test_event_code: 'TEST12345' // Uncomment for testing in Events Manager
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
  }

  return response.json();
}

export const sendMetaEvents = async (
  pixelId: string,
  apiToken: string,
  events: MetaEvent[],
  onProgress: (progress: { current: number, total: number }) => void
) => {
  const BATCH_SIZE = 1000; // Meta recommends batches up to 1000 for performance
  let sentCount = 0;
  const totalEvents = events.length;

  for (let i = 0; i < totalEvents; i += BATCH_SIZE) {
    const batch = events.slice(i, i + BATCH_SIZE);
    try {
      await sendBatch(pixelId, apiToken, batch);
      sentCount += batch.length;
      onProgress({ current: sentCount, total: totalEvents });
    } catch (error) {
        // Add context to the error
        const failedCount = totalEvents - (sentCount);
        throw new Error(`Failed to send batch starting at event ${sentCount + 1}. ${failedCount} events were not sent. Reason: ${(error as Error).message}`);
    }
  }
};