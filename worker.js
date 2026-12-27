export default {
  async fetch(request, env, ctx) {
    return new Response(
      "My Cloudflare Worker is running!",
      {
        headers: {
          "content-type": "text/plain"
        }
      }
    );
  }
};
