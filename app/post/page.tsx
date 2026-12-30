'use client';
import { useState } from 'react';

export default function Post() {
  const [ok, setOk] = useState(false);
  if (ok) return <div className="bg-emerald-50 p-6 rounded">Livrare postată. Șoferii din zonă o văd imediat.</div>;

  return (
    <form className="bg-white p-6 rounded shadow max-w-md" onSubmit={e => { e.preventDefault(); setOk(true); }}>
      <h2 className="text-xl font-bold mb-4">Postează o livrare</h2>
      <input required placeholder="De la (farmacie / magazin)" className="w-full border p-2 mb-3 rounded" />
      <input required placeholder="Destinație" className="w-full border p-2 mb-3 rounded" />
      <input required placeholder="Ce se livrează" className="w-full border p-2 mb-3 rounded" />
      <input required type="number" placeholder="Tarif șofer (RON)" className="w-full border p-2 mb-4 rounded" />
      <button className="w-full bg-emerald-600 text-white py-2 rounded">Publică</button>
    </form>
  );
}
