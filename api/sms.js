export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  const { From, Body } = req.body;
  console.log(`SMS from ${From}: ${Body}`);

  const key = process.env.IFTTT_WEBHOOK_KEY;

  const iftttUrls = [
    `https://maker.ifttt.com/trigger/open_gate/with/key/${key}`,
    `https://maker.ifttt.com/trigger/open_side_gate/with/key/${key}`,
  ];

  const payload = JSON.stringify({
    value1: From,
    value2: Body,
    value3: new Date().toISOString(),
  });

  const results = await Promise.allSettled(
    iftttUrls.map((url) =>
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      })
    )
  );

  results.forEach((result, i) => {
    if (result.status === 'rejected' || !result.value.ok) {
      console.error(`IFTTT call ${i + 1} failed:`, result.reason ?? result.value.status);
    } else {
      console.log(`IFTTT call ${i + 1} succeeded`);
    }
  });

  // Always return 200 TwiML so Twilio doesn't retry
  res.setHeader('Content-Type', 'text/xml');
  res.status(200).send('<Response></Response>');
}
