import { japaneseContent as batch1, japaneseRecipeTranslations as recipes1 } from './japaneseContent.js'
import { japaneseContentBatch2, japaneseRecipeTranslationsBatch2 } from './japaneseContentBatch2.js'

import { japaneseContentBatch3, japaneseRecipeTranslationsBatch3 } from './japaneseContentBatch3.js'
export const japaneseContent = { ...batch1, ...japaneseContentBatch2, ...japaneseContentBatch3 }
export const japaneseRecipeTranslations = { ...recipes1, ...japaneseRecipeTranslationsBatch2, ...japaneseRecipeTranslationsBatch3 }
