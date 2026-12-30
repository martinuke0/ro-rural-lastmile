import { deliveries } from '@/lib/deliveries';

export default function Jobs() {
  const open = deliveries.filter(d => d.status === 'open');
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Livrări disponibile</h1>
      <div className="space-y-3">
        {open.map(d => (
          <div key={d.id} className="bg-white p-4 rounded shadow border-l-4 border-emerald-500">
            <div className="flex justify-between">
              <div>
                <p className="font-medium">{d.item}</p>
                <p className="text-sm text-gray-600">{d.from} → {d.to}</p>
                <p className="text-xs text-gray-500">{d.town}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-emerald-700">{d.fee} RON</p>
                <button className="mt-1 bg-emerald-600 text-white px-3 py-1 rounded text-sm">Claim</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
