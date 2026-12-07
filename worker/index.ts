
interface Env {
  RESEND_API_KEY?: string;
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const RECIPIENT = 'oluwakemiegbinola@gmail.com';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[char] || char);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed' }, 405);
      }

      if (!env.RESEND_API_KEY) {
        return json({
          error: 'Email service is not configured yet.',
        }, 503);
      }

      let data: Record<string, unknown>;

      try {
        data = await request.json() as Record<string, unknown>;
      } catch {
        return json({ error: 'Invalid request data.' }, 400);
      }

      const name = String(data.name || '').trim();
      const email = String(data.email || '').trim();
      const details = String(data.details || '').trim();

      if (!name || !email || !details) {
        return json({
          error: 'Name, email and project details are required.',
        }, 400);
      }

      if (
        name.length > 150 ||
        email.length > 254 ||
        details.length > 10000 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        return json({ error: 'Please check your submitted information.' }, 400);
      }

      const organization = String(data.organization || '');
      const role = String(data.role || '');
      const budget = String(data.budget || '');
      const deadline = String(data.deadline || '');
      const services = Array.isArray(data.services)
        ? data.services.map(String).join(', ')
        : 'Not specified';

      const fields = {
        Name: name,
        Email: email,
        Organization: organization,
        Role: role,
        Services: services,
        Budget: budget,
        Deadline: deadline,
        'Project Details': details,
      };

      const html = Object.entries(fields)
        .map(([label, value]) =>
          `<p><strong>${escapeHtml(label)}:</strong><br/>${escapeHtml(value)}</p>`
        )
        .join('');

      try {
        const emailResponse = await fetch(
          'https://api.resend.com/emails',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${env.RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: 'Oluwakemi Egbinola Website <onboarding@resend.dev>',
              to: [RECIPIENT],
              reply_to: email,
              subject: `New Project Enquiry from ${name}`,
              html,
            }),
          }
        );

        const result = await emailResponse.json().catch(() => ({}));

        if (!emailResponse.ok) {
          console.error('Resend error:', result);

          return json({
            error: 'Email delivery failed. Please try again later.',
          }, 502);
        }

        return json({
          success: true,
          message: 'Your project request has been sent successfully.',
        });
      } catch (error) {
        console.error('Email request failed:', error);

        return json({
          error: 'Unable to send your message. Please try again.',
        }, 500);
      }
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'API endpoint not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
