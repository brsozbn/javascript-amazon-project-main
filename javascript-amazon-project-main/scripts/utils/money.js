export function formatCurrency(priceCents) {
  return (Math.round(priceCents) / 100).toFixed(2);
}

// kıvırcık parentezler olmadan yazabiliyoruz default özelliği ile söz dizimi daha temiz oluyor her dosyada bir kere kullanılabilir.
export default formatCurrency;
