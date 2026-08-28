import React from 'react';

function locShort(loc) {
  if (!loc) return '-';
  if (loc.address) return loc.address.length > 28 ? loc.address.slice(0, 28) + '…' : loc.address;
  if (loc.latitude) return `${loc.latitude.toFixed(3)}, ${loc.longitude.toFixed(3)}`;
  return '-';
}

export default function LeadsTable({ leads, onSelect }) {
  if (!leads.length) return <div className="empty">No leads yet. Once customers message the WhatsApp bot, they'll show up here.</div>;

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>WhatsApp #</th>
          <th>Trip</th>
          <th>Pickup</th>
          <th>Drop</th>
          <th>Date</th>
          <th>Pax</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((l) => (
          <tr key={l._id} onClick={() => onSelect(l)}>
            <td>{l.customerName || '-'}</td>
            <td>{l.waNumber}</td>
            <td>{l.tripType || '-'}</td>
            <td>{locShort(l.pickup)}</td>
            <td>{locShort(l.drop)}</td>
            <td>{l.pickupDate || '-'}</td>
            <td>{l.passengerCount || '-'}</td>
            <td><span className={`badge ${l.status}`}>{l.status}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
