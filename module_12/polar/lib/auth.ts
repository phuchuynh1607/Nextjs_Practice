import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";

import { polar, checkout, webhooks } from "@polar-sh/better-auth";
import { createPolarCore } from "@polar-sh/sdk/2026-10";

const polarClient = createPolarCore({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  environment: "sandbox",
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  plugins: [
    polar({
      client: polarClient,
      createCustomerOnSignUp: true,
      use: [
        checkout({
          products: [
            {
              productId: "518cf30c-281f-4313-972a-c97ce546da3c",
              slug: "pro",
            },
          ],
          successUrl: "/",
          authenticatedUsersOnly: true,
        }),
        webhooks({
          secret: process.env.POLAR_WEBHOOK_SECRET!,
          onOrderCreated: async () => {},
          onOrderPaid: async (order) => {
            const user = await prisma.user.findFirst({
              where: {
                OR: [
                  { email: order.data.customer.email! },
                  { id: order.data.customer.external_id! },
                ],
              },
            });

            if (!user) {
              throw new Error("user not found");
            }

            await prisma.user.update({
              where: {
                id: user.id,
              },
              data: {
                plan: "PRO",
              },
            });
          },
        }),
      ],
    }),
  ],
});
