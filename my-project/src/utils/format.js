export const WHATSAPP_PHONE = '917352279080';

export const formatINR = (amount) => {
  const num = Math.round(Number(amount) || 0);
  return `₹${num.toLocaleString('en-IN')}`;
};

export const getAppliedUnitPrice = (product, lotQty) => {
  const slabs = [...(product.slabPricing || [])].sort((a, b) => b.minLots - a.minLots);
  const matched = slabs.find((slab) => lotQty >= slab.minLots);
  return matched ? matched.price : product.basePrice;
};

export const calculateLineSubtotal = (product, lotQty) => {
  const unitPrice = getAppliedUnitPrice(product, lotQty);
  const totalMeters = lotQty * (product.lotSize || 1);
  return {
    unitPrice,
    totalMeters,
    subtotal: unitPrice * totalMeters,
    savings: (product.basePrice - unitPrice) * totalMeters,
  };
};

export const calculateBagTotals = (cartEntries) => {
  let subtotal = 0;
  let slabSavings = 0;
  let totalLots = 0;

  cartEntries.forEach((entry) => {
    const line = calculateLineSubtotal(entry.product, entry.lots);
    subtotal += entry.product.basePrice * line.totalMeters;
    slabSavings += line.savings;
    totalLots += entry.lots;
  });

  // Extra volume discount when ordering 3+ lots or ₹30,000+ goods value
  const extraVolumeDiscount = subtotal >= 30000 || totalLots >= 3 ? Math.round(subtotal * 0.04) : 0;
  const volumeDiscount = slabSavings + extraVolumeDiscount;
  const taxableAmount = Math.max(0, subtotal - volumeDiscount);
  const gstAmount = Math.round(taxableAmount * 0.05);
  const estimatedTotal = taxableAmount + gstAmount;

  return {
    subtotal,
    volumeDiscount,
    taxableAmount,
    gstAmount,
    estimatedTotal,
    totalLots,
  };
};

export const buildWhatsAppOrderMessage = ({ buyer, cartEntries, totals }) => {
  const lines = cartEntries.map((entry, idx) => {
    const line = calculateLineSubtotal(entry.product, entry.lots);
    const colorText = entry.selectedColor ? ` | Color: ${entry.selectedColor}` : '';
    return `${idx + 1}. ${entry.product.name} (#${entry.product.sku})${colorText}\n   ${entry.lots} Lot${entry.lots > 1 ? 's' : ''} (${line.totalMeters}${entry.product.unit === 'meter' ? 'm' : ' pcs'}) × ${formatINR(line.unitPrice)}/${entry.product.unit === 'meter' ? 'm' : 'pc'} = ${formatINR(line.subtotal)}`;
  });

  return [
    '*Namaste RS Textile!*',
    'New B2B Wholesale Order Inquiry:',
    '',
    `*Shop / Business:* ${buyer.shopName || 'Retail Partner'}`,
    buyer.contactPerson ? `*Contact:* ${buyer.contactPerson}` : null,
    buyer.city ? `*City / Pincode:* ${buyer.city}` : null,
    buyer.gstin ? `*GSTIN:* ${buyer.gstin}` : null,
    buyer.transport ? `*Transport:* ${buyer.transport}` : null,
    '',
    `*Selected Wholesale Lots (${totals.totalLots} Lots):*`,
    ...lines,
    '',
    `*Subtotal:* ${formatINR(totals.subtotal)}`,
    totals.volumeDiscount > 0 ? `*Volume Discount:* -${formatINR(totals.volumeDiscount)}` : null,
    `*Est. GST (5%):* ${formatINR(totals.gstAmount)}`,
    `*Estimated Total:* ${formatINR(totals.estimatedTotal)}`,
    buyer.notes ? `\n*Notes:* ${buyer.notes}` : null,
    '_(Final invoice & freight confirmed upon dispatch.)_',
  ]
    .filter((line) => line !== null)
    .join('\n');
};

export const buildWhatsAppOrderUrl = (orderPayload) => {
  const msg = buildWhatsAppOrderMessage(orderPayload);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
};
