const supabaseRestUrl = import.meta.env.VITE_SUPABASE_REST_URL?.replace(/\/$/, '');
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const contactTable = import.meta.env.VITE_SUPABASE_CONTACT_TABLE || 'contact_messages';

function getClientContext() {
  if (typeof window === 'undefined') {
    return {
      page_url: null,
      user_agent: null,
    };
  }

  return {
    page_url: window.location.href,
    user_agent: window.navigator.userAgent,
  };
}

function normalizeSupabaseError(error) {
  if (!error) {
    return 'Supabase rejected the message.';
  }

  return error.message || error.details || error.hint || 'Supabase rejected the message.';
}

export async function submitContactMessage(formData) {
  if (!supabaseRestUrl || !supabaseAnonKey) {
    throw new Error('Contact database is not configured for this build.');
  }

  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    project_type: formData.projectType,
    budget_timeline: formData.budgetTimeline.trim() || null,
    message: formData.message.trim(),
    source: 'portfolio',
    ...getClientContext(),
  };

  const response = await fetch(`${supabaseRestUrl}/${contactTable}`, {
    method: 'POST',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let error;

    try {
      error = await response.json();
    } catch {
      error = { message: await response.text() };
    }

    throw new Error(normalizeSupabaseError(error));
  }

  return payload;
}
