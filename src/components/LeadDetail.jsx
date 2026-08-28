import React from 'react';

function locText(loc) {
  if (!loc) return '-';
  if (loc.address) return loc.address;
  if (loc.latitude && loc.longitude) return `${loc.latitude}, ${loc.longitude} (map pin)`;
  return '-';
}

export default function LeadDetail({ lead, onClose, onStatusChange }) {
  if (!lead) return null;
  return (
    <div className="drawer">
      <button className="close-btn" onClick={onClose}>×</button>
      <h2>{lead.customerName || 'Unnamed lead'}</h2>
      <div className="row"><b>WhatsApp #</b> {lead.waNumber}</div>
      <div className="row"><b>Trip type</b> {lead.tripType || '-'}</div>

      {lead.tripType === 'MULTI_CITY' ? (
        (lead.legs || []).map((leg, i) => (
          <div className="row" key={i}>
            <b>Leg {i + 1}</b> {locText(leg.pickup)} → {locText(leg.drop)} ({leg.date} {leg.time})
          </div>
        ))
      ) : (
        <>
          <div className="row"><b>Pickup</b> {locText(lead.pickup)}</div>
          <div className="row"><b>Drop</b> {locText(lead.drop)}</div>
          <div className="row"><b>Date / Time</b> {lead.pickupDate} {lead.pickupTime}</div>
          {lead.tripType === 'ROUND_TRIP' && (
            <div className="row"><b>Return</b> {lead.returnDate} {lead.returnTime}</div>
          )}
          {lead.tripType === 'LOCAL' && <div className="row"><b>Package</b> {lead.localPackage}</div>}
        </>
      )}

      <div className="row"><b>Passengers</b> {lead.passengerCount || '-'}</div>
      <div className="row"><b>Customer type</b> {lead.customerType || '-'}</div>
      {lead.companyName && <div className="row"><b>Company</b> {lead.companyName}</div>}
      {lead.gstin && <div className="row"><b>GSTIN</b> {lead.gstin}</div>}
      <div className="row"><b>Status</b>
        <select value={lead.status} onChange={(e) => onStatusChange(lead._id, e.target.value)}>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="ABANDONED">ABANDONED</option>
          <option value="HANDED_OFF_TO_HUMAN">HANDED_OFF_TO_HUMAN</option>
        </select>
      </div>
      <div className="row"><b>Created</b> {new Date(lead.createdAt).toLocaleString()}</div>
      {lead.notes?.length > 0 && (
        <div className="row"><b>Notes</b> {lead.notes.join('; ')}</div>
      )}

      <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
        <a href={`https://wa.me/${lead.waNumber}`} target="_blank" rel="noreferrer">
          <button>💬 WhatsApp</button>
        </a>
        <a href={`tel:${lead.waNumber}`}>
          <button>📞 Call</button>
        </a>
      </div>
    </div>
  );
}
