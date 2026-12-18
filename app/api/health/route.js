export const dynamic = "force-dynamic";

function hasEnv(name) {
  return Boolean(process.env[name]);
}

export function GET() {
  return Response.json(
    {
      ok: true,
      app: "lineator-prompt-machine",
      hasSupabaseUrl: hasEnv("NEXT_PUBLIC_SUPABASE_URL"),
      hasSupabaseAnonKey: hasEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
      hasSupabaseServiceRoleKey: hasEnv("SUPABASE_SERVICE_ROLE_KEY"),
      hasAnthropicApiKey: hasEnv("ANTHROPIC_API_KEY"),
      hasStripeSecretKey: hasEnv("STRIPE_SECRET_KEY"),
      hasStripeWebhookSecret: hasEnv("STRIPE_WEBHOOK_SECRET"),
      hasStripePublishableKey: hasEnv("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
