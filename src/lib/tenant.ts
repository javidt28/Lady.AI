import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { hasDatabase } from "@/lib/env";
import { clerkEnabled } from "@/lib/auth-config";

export interface TenantContext {
  userId: string;
  workspaceId?: string;
}

export async function getTenantContext(): Promise<TenantContext> {
  if (!clerkEnabled) {
    return { userId: "dev-user", workspaceId: "dev-workspace" };
  }

  const { userId } = await auth();

  if (!userId) {
    throw new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  if (!hasDatabase) {
    return { userId, workspaceId: "dev-workspace" };
  }

  const user = await prisma.user.upsert({
    where: { externalId: userId },
    update: {},
    create: {
      externalId: userId,
      email: `${userId}@placeholder.local`,
      memberships: {
        create: {
          role: "OWNER",
          workspace: {
            create: {
              name: "My Workspace",
              slug: `ws-${userId.slice(0, 8)}`,
            },
          },
        },
      },
    },
    include: {
      memberships: {
        include: {
          workspace: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  const membership = user.memberships[0];

  if (!membership?.workspaceId) {
    throw new Response(JSON.stringify({ error: "Workspace not found" }), { status: 403 });
  }

  return { userId, workspaceId: membership.workspaceId };
}
