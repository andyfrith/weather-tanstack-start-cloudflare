import { toolDefinition } from '@tanstack/ai'
import { z } from 'zod'
import activities from '@/data/activities'

// Tool definition for getting activities
export const getActivitiesToolDef = toolDefinition({
  name: 'getActivities',
  description: 'Get all activities from the database',
  inputSchema: z.object({}),
  outputSchema: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      image: z.string(),
      description: z.string(),
      shortDescription: z.string(),
      price: z.number(),
    }),
  ),
})

// Server implementation
export const getActivities = getActivitiesToolDef.server(() => activities)

// Tool definition for activity recommendation
export const recommendActivityToolDef = toolDefinition({
  name: 'recommendActivity',
  description:
    'REQUIRED tool to display an activity recommendation to the user. This tool MUST be used whenever recommending a activity - do NOT write recommendations yourself. This displays the activity in a special appealing format with a buy button.',
  inputSchema: z.object({
    id: z
      .union([z.string(), z.number()])
      .describe(
        'The ID of the activity to recommend (from the getActivities results)',
      ),
  }),
  outputSchema: z.object({
    id: z.number(),
  }),
})

// Tool definition for personal preference
export const getPersonalActivityPreferenceToolDef = toolDefinition({
  name: 'getPersonalActivityPreference',
  description:
    "Get the user's activity preference from their local browser storage",
  inputSchema: z.object({}),
  outputSchema: z.object({
    preference: z.string(),
  }),
})

// Tool definition for wish list (needs approval)
export const addToWishListToolDef = toolDefinition({
  name: 'addToWishList',
  description: "Add an activity to the user's wish list (requires approval)",
  inputSchema: z.object({
    activityId: z.string(),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    activityId: z.string(),
    totalItems: z.number(),
  }),
  needsApproval: true,
})

// Tool definition for add to cart (server + client)
export const addToCartToolDef = toolDefinition({
  name: 'addToCart',
  description: 'Add an activity to the shopping cart (requires approval)',
  inputSchema: z.object({
    activityId: z.string(),
    quantity: z.number(),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    cartId: z.string(),
    activityId: z.string(),
    quantity: z.number(),
    totalItems: z.number(),
  }),
  needsApproval: true,
})
