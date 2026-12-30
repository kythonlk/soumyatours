// Temporary public-service switch. Retained content can be restored by enabling this.
export const siteFeatures = { dambadiva: false };
export function isDambadiva(item: {slug?:string; category_slug?:string; category?:string}):boolean {
  return /dambadiva|dambadiwa/i.test(`${item.slug || ''} ${item.category_slug || ''}`) || item.category === 'Pilgrimage guide';
}
