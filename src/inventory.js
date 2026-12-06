import { ITEMS } from './content.js';

export class Inventory {
  constructor(onChange) {
    this.items = new Map();
    this.selected = 0;
    this.maxSlots = 20;
    this.onChange = onChange || (() => {});
    this.add('milo', 1, true);
    this.add('food', 1, true);
  }

  add(id, qty = 1, silent = false) {
    if (!ITEMS[id]) return false;
    if (!this.items.has(id) && this.items.size >= this.maxSlots) return false;
    const next = (this.items.get(id) || 0) + qty;
    this.items.set(id, next);
    if (!silent) this.onChange();
    return true;
  }

  remove(id, qty = 1) {
    if (!this.items.has(id)) return false;
    const next = this.items.get(id) - qty;
    if (next <= 0) this.items.delete(id);
    else this.items.set(id, next);
    this.onChange();
    return true;
  }

  count(id) { return this.items.get(id) || 0; }
  has(id, qty = 1) { return this.count(id) >= qty; }

  entries() {
    return [...this.items.entries()].map(([id, count]) => ({ id, count, ...ITEMS[id] }));
  }

  clear() {
    this.items.clear();
    this.selected = 0;
    this.onChange();
  }

  toSave() { return Object.fromEntries(this.items.entries()); }

  load(data) {
    this.items.clear();
    if (data) {
      for (const [id, qty] of Object.entries(data)) if (ITEMS[id] && qty > 0) this.items.set(id, qty);
    }
    if (!this.items.has('milo')) this.items.set('milo', 1);
    this.onChange();
  }
}
