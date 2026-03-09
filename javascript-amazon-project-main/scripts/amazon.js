// Bu bizim oluşturduğumuz eski products objesi
// const products = [
//   {
//     image: "images/products/athletic-cotton-socks-6-pairs.jpg",
//     name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
//     rating: {
//       stars: 4.5,
//       count: 87,
//     },
//     priceCents: 1090,
//   },
//   {
//     image: "images/products/intermediate-composite-basketball.jpg",
//     name: "Intermediate Size Basketball",
//     rating: {
//       stars: 4,
//       count: 127,
//     },
//     priceCents: 2095,
//   },
//   {
//     image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
//     name: "Adults Plain Cotton T-Shirt - 2 Pack",
//     rating: {
//       stars: 4.5,
//       count: 56,
//     },
//     priceCents: 799,
//   },
//   // Yeni bir ürün eklerken yaptığımız tek şey dataya bir obje daha eklemek bunu javascript sayesinde yapıyoruz.
//   {
//     image: "images/products/black-2-slot-toaster.jpg",
//     name: "2 Slot Toaster - Black",
//     rating: {
//       stars: 5,
//       count: 2197,
//     },
//     priceCents: 1899,
//   },
// ];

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
          $${(product.priceCents / 100).toFixed(2)}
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

/* Buradaki mantık önce tüm butonları seçtik (döndük) sonrasında butonlara tıkladığımızda bir fonksiyon çalıştıracağımızı söyledik fonksiyonun amacı sepete ürünleri eklemek sayfada gördüğümüz ürünleri cart.js in içindeki cart değişkenine dizisine eklemek fakat sepete eklerken Add to Cart html etiketine data-product-name data özelliğini ekledik hangi ürüne tıkladığımızı bilelim diye tıkladğımızda bize product.name i vericek sonrasında eklerken bir sorun çıktı sorun aynı üründen iki tane eklediğimizde bunları ayrı ayrı ürün olarak eklemesiydi bunun içinde cart ın içindeki itemleri döndük eğer bu ürün sepetimizin içinde varsa yani ürünün adı ile sepetin içindeki ürünün adı eşleşiyorsa sepetin içindeki ürünü matchingItem eşleşen ürün isimli değişkenimize kaydettik daha sonra eşleşen ürün true ise sadece sayısını arttırdık eğer eşleşen ürün yoksa bu ürünü sepetimize baştan ekledik. BURADA ÜRÜN İSMİNİ KULLANMANIN ÇOKTA MANTIKLI OLMADIĞINI ANLAYACAĞIZ ÇÜNKÜ AYNI İSİMDE İKİ FARKLI ÜRÜN OLABİLİR BU YÜZDEN İD YANİ ÜRÜNÜN KİMLİĞİ GİBİ EŞSİZ BİR STRİNG DEĞERİNİ KULLANACAĞIZ.*/
/*document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.productName;

    let matchingItem;

    cart.forEach((item) => {
      if (productName === item.productName) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity++;
    } else {
      cart.push({
        productName: productName,
        quantity: 1,
      });
    }

    console.log(cart);
  });
});*/

// Burada Name değerlerini Id ile güncelliyoruz. Güncellemeye önce html data-product-name ile başlıyoruz sonra javascript i güncelliyoruz. Aynı isimli iki ürün olabilir ama Aynı id li iki ürün olamaz. Id ler eşsizdir.
document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    let matchingItem;

    cart.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity++;
    } else {
      cart.push({
        productId: productId,
        quantity: 1,
      });
    }

    // Burada ana sayfamızda yer alan sepetteki ürünlerin sayısını güncelledik önce sepetin içindeki ürün sayısını hesapladık sonra dom ile javascriptin içinden html tarafındaki class yardımı ile elementin içinden sayfaya bastık.
    let cartQuantity = 0;

    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
  });
});
