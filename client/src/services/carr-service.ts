export type CartItem = {
  id: number | string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
};

const KEY = "cart";

function read(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function write(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function addItem(item: CartItem) {
  const list = read();
  const idx = list.findIndex((i) => i.id === item.id);
  if (idx >= 0) list[idx].quantity = Math.min(9999, list[idx].quantity + item.quantity);
  else list.push(item);
  write(list);
}


export function getItems(): CartItem[] {
  return read();
}

export function updateQty(id: number | string, qty: number) {
  const list = read();
  const i = list.findIndex((x) => x.id === id);
  if (i >= 0) {
    list[i].quantity = Math.max(1, Math.min(9999, Math.floor(qty || 1)));
    write(list);
  }
}

export function removeItem(id: number | string) {
  const list = read().filter((x) => x.id !== id);
  write(list);
}

export function clearCart() {
  write([]);
}

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const freight = 0;
  const total = subtotal + freight;
  return { subtotal, freight, total };
}
