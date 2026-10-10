import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  typegen: {
    path: '../lib/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../lib/sanity.types.ts',
    overloadClientMethods: true,
  },
})
