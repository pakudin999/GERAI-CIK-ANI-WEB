import { WHATSAPP_NUMBER } from '../data/constants.js';

export const buildUrl = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Buka WhatsApp dalam tab baru. Kalau popup disekat, pergi terus ke URL dalam tab yang sama.
export const sendToWhatsApp = (text) => {
    const url = buildUrl(text);
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url;
};
