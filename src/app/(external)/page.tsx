"use client";

import { useState } from "react";

type Screen = "crm" | "pos" | "invoices" | "products" | "users";

const screens: { id: Screen; label: string; icon: string }[] = [
  { id: "crm", label: "CRM", icon: "◉" },
  { id: "pos", label: "Punto de venta", icon: "▣" },
  { id: "invoices", label: "Facturas", icon: "▤" },
  { id: "products", label: "Productos", icon: "◇" },
  { id: "users", label: "Usuarios", icon: "♙" },
];

const contacts = [
  { name: "Contacto de muestra 01", business: "Tienda La Esquina", status: "Prospecto", last: "Hoy" },
  { name: "Contacto de muestra 02", business: "Café Naranjo", status: "Cliente", last: "Ayer" },
  { name: "Contacto de muestra 03", business: "Mercado Centralito", status: "Seguimiento", last: "18 dic" },
];

const initialProducts = [
  { name: "Café de olla", code: "CAF-001", stock: 18, price: 48 },
  { name: "Pan de elote", code: "POS-002", stock: 12, price: 42 },
  { name: "Taza de barro", code: "ACC-003", stock: 7, price: 95 },
];

const initialInvoices = [
  { id: "FAC-2026-014", client: "Tienda La Esquina", date: "22 dic 2026", total: "$2,490", status: "Pagada" },
  { id: "FAC-2026-013", client: "Café Naranjo", date: "20 dic 2026", total: "$1,850", status: "Pendiente" },
  { id: "FAC-2026-012", client: "Mercado Centralito", date: "18 dic 2026", total: "$3,200", status: "Pagada" },
];

const initialUsers = [
  { name: "Usuario de muestra 01", role: "Administración", status: "Activo" },
  { name: "Usuario de muestra 02", role: "Ventas", status: "Activo" },
  { name: "Usuario de muestra 03", role: "Inventario", status: "Invitación pendiente" },
];

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="border-b bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
          <tr>{headers.map((header) => <th className="px-4 py-3" key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => <tr className="border-b last:border-0 hover:bg-slate-50" key={row[0]}>{row.map((cell, index) => <td className="px-4 py-4" key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

function Badge({ children }: { children: string }) {
  return <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">{children}</span>;
}

export default function Home() {
  const [active, setActive] = useState<Screen>("crm");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [message, setMessage] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [userSearch, setUserSearch] = useState("");

  const cartTotal = initialProducts.reduce((sum, product) => sum + product.price * (cart[product.name] ?? 0), 0);
  const selectedScreen = screens.find((screen) => screen.id === active);

  function addToCart(name: string) {
    setCart((current) => ({ ...current, [name]: (current[name] ?? 0) + 1 }));
    setMessage(`${name} agregado al pedido de muestra.`);
  }

  function renderContent() {
    if (active === "crm") {
      return <section className="space-y-5"><div><h2 className="text-xl font-semibold">Relaciones con clientes</h2><p className="mt-1 text-sm text-slate-500">Contactos y oportunidades de seguimiento del negocio.</p></div><div className="grid gap-4 sm:grid-cols-3">{[["Contactos", "128"], ["Oportunidades abiertas", "14"], ["Seguimientos hoy", "6"]].map(([label, value]) => <article className="rounded-xl border bg-white p-5" key={label}><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></article>)}</div><div className="overflow-hidden rounded-xl border bg-white"><Table headers={["Contacto", "Negocio", "Etapa", "Último contacto"]} rows={contacts.map((contact) => [contact.name, contact.business, contact.status, contact.last])} /></div></section>;
    }
    if (active === "pos") {
      return <section className="grid gap-5 xl:grid-cols-[1.4fr_.6fr]"><div><h2 className="text-xl font-semibold">Venta rápida</h2><p className="mt-1 text-sm text-slate-500">Agrega productos al pedido de muestra.</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{initialProducts.map((product) => <article className="rounded-xl border bg-white p-5" key={product.code}><div className="grid size-12 place-items-center rounded-lg bg-amber-50 text-xl">◇</div><h3 className="mt-4 font-semibold">{product.name}</h3><p className="mt-1 text-sm text-slate-500">{product.code} · {product.stock} disponibles</p><div className="mt-4 flex items-center justify-between"><b>${product.price} MXN</b><button className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white" onClick={() => addToCart(product.name)}>Agregar</button></div></article>)}</div></div><aside className="h-fit rounded-xl border bg-white p-5"><h3 className="font-semibold">Pedido actual</h3>{Object.entries(cart).length ? <ul className="mt-4 space-y-3">{Object.entries(cart).map(([name, count]) => <li className="flex justify-between gap-3 text-sm" key={name}><span>{count} × {name}</span><b>${initialProducts.find((product) => product.name === name)!.price * count}</b></li>)}</ul> : <p className="mt-4 text-sm text-slate-500">No hay productos seleccionados.</p>}<div className="mt-5 flex justify-between border-t pt-4 font-semibold"><span>Total de muestra</span><span>${cartTotal} MXN</span></div><button disabled={!cartTotal} onClick={() => { setCart({}); setMessage("Venta de prueba registrada; no se procesó ningún pago."); }} className="mt-4 w-full rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">Completar venta demo</button></aside></section>;
    }
    if (active === "invoices") {
      return <section><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">Facturación</h2><p className="mt-1 text-sm text-slate-500">Comprobantes de ejemplo, no fiscales.</p></div><button className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white" onClick={() => { setInvoices((current) => [{ id: `FAC-DEMO-${String(current.length + 1).padStart(3, "0")}`, client: "Cliente de prueba", date: "Hoy", total: "$0", status: "Borrador" }, ...current]); setMessage("Borrador ficticio agregado."); }}>Nueva factura de prueba</button></div><div className="overflow-hidden rounded-xl border bg-white"><Table headers={["Folio", "Cliente", "Fecha", "Total", "Estado"]} rows={invoices.map((invoice) => [invoice.id, invoice.client, invoice.date, `${invoice.total} MXN`, invoice.status])} /></div><p className="mt-3 text-xs text-slate-500">Esta pantalla no genera CFDI ni se conecta al SAT.</p></section>;
    }
    if (active === "products") {
      return <section><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">Catálogo de productos</h2><p className="mt-1 text-sm text-slate-500">Existencias y precios de muestra en MXN.</p></div><button className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white" onClick={() => { setProducts((current) => [...current, { name: `Producto demo ${current.length + 1}`, code: `DEMO-${current.length + 1}`, stock: 5, price: 50 }]); setMessage("Producto de muestra agregado al catálogo."); }}>Agregar producto</button></div><div className="overflow-hidden rounded-xl border bg-white"><Table headers={["Producto", "Código", "Existencia", "Precio"]} rows={products.map((product) => [product.name, product.code, `${product.stock} unidades`, `$${product.price} MXN`])} /></div></section>;
    }
    const filtered = initialUsers.filter((user) => `${user.name} ${user.role}`.toLowerCase().includes(userSearch.toLowerCase()));
    return <section><div className="mb-5"><h2 className="text-xl font-semibold">Usuarios y permisos</h2><p className="mt-1 text-sm text-slate-500">Accesos de ejemplo para un equipo pequeño.</p></div><label className="mb-4 block max-w-sm text-sm font-medium">Buscar usuario<input className="mt-2 w-full rounded-lg border px-3 py-2" value={userSearch} onChange={(event) => setUserSearch(event.target.value)} placeholder="Nombre o rol" /></label><div className="overflow-hidden rounded-xl border bg-white"><Table headers={["Usuario", "Rol", "Acceso"]} rows={filtered.map((user) => [user.name, user.role, user.status])} /></div></section>;
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <aside className="border-b bg-white p-4 md:min-h-screen md:w-64 md:border-r md:border-b-0 md:p-5">
        <a className="flex items-center gap-3 font-bold no-underline" href="/"><span className="grid size-10 place-items-center rounded-xl bg-indigo-700 text-white">B</span><span>BuboLabs<small className="block text-xs font-normal text-slate-500">Banco de pantallas</small></span></a>
        <p className="mt-8 hidden text-xs font-semibold tracking-widest text-slate-400 uppercase md:block">Módulos de negocio</p>
        <nav className="mt-4 flex gap-2 overflow-x-auto md:flex-col" aria-label="Pantallas de demostración">{screens.map((screen) => <button key={screen.id} onClick={() => { setActive(screen.id); setMessage(""); }} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${active === screen.id ? "bg-indigo-50 text-indigo-800" : "text-slate-600 hover:bg-slate-100"}`}><span aria-hidden="true">{screen.icon}</span>{screen.label}</button>)}</nav>
        <div className="mt-8 hidden rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500 md:block">Demo de portafolio. Datos inventados; no representa un sistema conectado.</div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-5 py-4 sm:px-8">
          <div><p className="text-xs text-slate-500">BuboLabs / Pantallas de negocio</p><h1 className="mt-1 text-xl font-bold">{selectedScreen?.label}</h1></div>
          <Badge>Datos ficticios</Badge>
        </header>
        <div className="p-5 sm:p-8">
          <div className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-950">Banco de pantallas para explorar módulos comunes de un sistema web a medida. Todo funciona localmente como demostración.</div>
          {message && <p role="status" className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{message}</p>}
          {renderContent()}
          <footer className="mt-10 border-t pt-5 text-center text-xs text-slate-500">Concepto BuboLabs · Sistema web a medida desde $699 USD · <a className="underline" href="https://wa.me/523336265402">WhatsApp</a> · <a className="underline" href="https://instagram.com/bubolabs.dev">@bubolabs.dev</a></footer>
        </div>
      </div>
    </main>
  );
}
