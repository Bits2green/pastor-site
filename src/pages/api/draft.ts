import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ cookies, redirect }) => {
  const draftSecret = import.meta.env.SANITY_API_TOKEN;

  if (!draftSecret) {
    return new Response('Draft mode secret not configured', { status: 500 });
  }

  // Set the draft mode cookie
  cookies.set('sanity-draft', draftSecret, {
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  // Redirect to homepage or the referring page
  return redirect('/', 302);
};