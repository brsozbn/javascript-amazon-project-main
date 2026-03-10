// import * as cartModule from "../data/cart.js" böyle bir yazımıda vardır cart js deki bütün değişkenleri cartmodule nesnesine aktarır biz özelliklerine öyle erişiriz cartModule ismini biz verdik.
import { cart, addToCart } from "../data/cart.js";
import { products } from "../data/products.js";
// eğer bu dosyada cart diye bir değişken oluşturursak bu dosyadaki cart ı çalıştıracak fakat bununda önüne geçmek için import cart ın yanına as anahtar kelimesini kullanarak ona takma bir isim verebiliriz böylece isim çakışmasının önüne geçmiş oluruz.

import { formatCurrency } from "./utils/money.js";

// programlamada en iyi uygulama birden fazla iş yapan kodumuz varsa bunları küçük fonksiyonlara ayırmaktır kod bu sayede daha kolay okunabilir hale gelir kolay okunabilir demek kodun kalabalığından kurtulup sadece mantığını anlayacak halde bırakmak demek. (Sepete ekle - sepet miktarını hesapla - HTML i güncelle)
let productsHTML = "";

products.forEach((product) => {
  productsHTML += `
    <div class="product-container">
        <div class="product-image-container">
          <img class="product-image" src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars" src="images/ratings/rating-${product.rating.stars * 10}.png">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          $${formatCurrency(product.priceCents)}
        </div>

        <div class="product-quantity-container">
          <select>
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        <div class="product-spacer"></div>

        <div class="added-to-cart">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
          Add to Cart
        </button>
    </div>
  `;
});

document.querySelector(".js-products-grid").innerHTML = productsHTML;

// güncelleme işlemlerini genellikle ana dosyada tutarız bu bir şeyi yönetmekten ziyade (sepeti) onu güncellemekle alakalıdır.
function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
}

document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;

    addToCart(productId);

    updateCartQuantity();
  });
});
