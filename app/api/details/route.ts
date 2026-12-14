import { getDetailsResponse } from "@/config/profile";

export async function GET(_req: Request) {
  return new Response(JSON.stringify(getDetailsResponse()), {
    headers: { "Content-Type": "application/json" },
  });
}
