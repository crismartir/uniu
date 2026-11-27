'use strict';

// Catálogo central do Mimo: regras e UI usam os mesmos códigos.
const CAT_EMOTIONS = Object.freeze([
  ['deu-match', 'Deu match', 0, 0, 1, 'profile'],
  ['pera-ai', 'Pera aí', 25, 0, 1, 'post'],
  ['segura-o-riso', 'Segura o riso', 50, 0, 2, 'post'],
  ['to-de-boa', 'Tô de boa', 75, 0, 1, 'post'],
  ['curti', 'Curti', 100, 0, 1, 'post'],
  ['sou-eu', 'Sou eu!', 0, 100, 2, 'post'],
  ['conta-mais', 'Conta mais', 25, 100, 2, 'post'],
  ['um-abraco', 'Um abraço', 50, 100, 3, 'comment'],
  ['arrasou', 'Arrasou!', 75, 100, 3, 'post'],
  ['rachei', 'Rachei!', 100, 100, 2, 'post'],
]);

const XP_RULES = Object.freeze({ reaction: 1, comment: 2, post: 5, profileComplete: 30, registration: 10, dailyRecurringCap: 30 });
const reactionCatalog = () => CAT_EMOTIONS.map((item, sortOrder) => ({ id: sortOrder + 1, code: item[0], displayName: item[1], assetUrl: '/mimo-reactions.png', assetType: 'sprite', animation: 'mimo-pop', affinityPoints: item[4], context: item[5], sortOrder, active: true, sprite: `${item[2]}% ${item[3]}%` }));
const allowedReactionCodes = new Set(CAT_EMOTIONS.map(item => item[0]));

module.exports = { CAT_EMOTIONS, XP_RULES, reactionCatalog, allowedReactionCodes };
