// Pengiraan harga. getPriceForQuantity disalin verbatim dari asal.

export const rm = (n) => 'RM ' + n.toFixed(2);

export const getPriceForQuantity = (item, quantity) => {
    if (quantity <= 0) return 0;
    const applicableTier = item.tiers.find(tier => quantity >= tier.minQty && quantity <= tier.maxQty);
    return applicableTier ? applicableTier.price : 0;
};

export const sumItems = (orderItems) =>
    Object.values(orderItems).reduce((acc, item) => acc + item.price * item.quantity, 0);
