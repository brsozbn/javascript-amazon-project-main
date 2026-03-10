// id lerden products.js in içinden ürünleri aratabiliriz başka özellikleri kaydetmiyoruz yani id yi kullanarak diğer tüm özelliklerini bulabiliriz bu yönteme Normalizing the data denir. Anlamadıysan 13:03:00 itibaren izle.
// JSON.parse stringten diziye geri döndürür cart değişkenini ve eğer localstroge silinirse bize null değerini verir bu yüzden varsayılan bir değer almak istiyoruz || operatörünü kullanıyoruz.
export let cart = JSON.parse(localStorage.getItem("cart")) || [
  {
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
  },
  {
    productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 1,
  },
];

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart)); //localstorage stringlerle çalıştığı için önce kaydetmek istediğimiz değişkene bir isim yazıyoruz sonra kaydetmek istediğimiz değişkeni stringe çeviriyoruz. Bu sayede her değişikliğimiz tarayıcıya kaydedilecek çünkü değişkenler geçicidir f5 attığımızda sıfırlanır eski değerine döner.
}

export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity++;
  } else {
    cart.push({
      //Burada her objemizin bir id si ve bir sayısı olucak şekile ayarladık o yüzden cart ın içindede aynı özellikleri kullanacağız.
      productId: productId,
      quantity: 1,
    });
  }

  saveToStorage();
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();
}
