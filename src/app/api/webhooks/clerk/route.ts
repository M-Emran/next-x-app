// src/app/api/webhooks/clerk/route.ts
import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma"; // <-- FIX: Using your project's correct import path

export async function POST(req: Request) {
  // <-- FIX: Use the correct environment variable name
  const SIGNING_SECRET = process.env.CLERK_WEBHOOK_SIGNING_SECRET; 

  if (!SIGNING_SECRET) {
    throw new Error(
      "Error: Please add CLERK_WEBHOOK_SIGNING_SECRET from Clerk Dashboard to .env"
    );
  }

  // Create new Svix instance with secret
  const wh = new Webhook(SIGNING_SECRET);

  // Get headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error: Missing Svix headers", {
      status: 400,
    });
  }

  // Get body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  let evt: WebhookEvent;

  // Verify payload with headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error: Could not verify webhook:", err);
    return new Response("Error: Verification error", {
      status: 400,
    });
  }

  const eventType = evt.type;

  // --- USER CREATED ---
  if (eventType === "user.created") {
    try {
      // <-- FIX: Use the verified evt.data object, NOT JSON.parse(body)
      // <-- FIX: Match the data to YOUR Prisma schema
      await prisma.user.create({
        data: {
          clerkId: evt.data.id,
          username: evt.data.username || `${evt.data.first_name}${evt.data.last_name}`.toLowerCase() || `user_${evt.data.id.slice(5,12)}`,
          email: evt.data.email_addresses[0].email_address,
          avatar: evt.data.image_url || "" 
        },
      });
      return new Response("User created", { status: 201 }); // 201 Created is more specific
    } catch (err) {
      console.error("Error creating user in database:", err);
      return new Response("Error: Failed to create a user!", {
        status: 500,
      });
    }
  }

  // --- USER DELETED ---
  if (eventType === "user.deleted") {
    try {
      // <-- FIX: Delete the user by their clerkId, which is unique
      await prisma.user.delete({ 
        where: { clerkId: evt.data.id } 
      });
      return new Response("User deleted", { status: 200 });
    } catch (err) {
      console.error("Error deleting user from database:", err);
      return new Response("Error: Failed to delete user!", {
        status: 500,
      });
    }
  }

  return new Response("Webhook received", { status: 200 });
}