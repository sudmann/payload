import { createServerFeature } from '@payloadcms/richtext-lexical'

export const FeatureBDependingOnA = createServerFeature({
  key: 'b',
  feature: {},
  dependenciesPriority: ['a'],
})
