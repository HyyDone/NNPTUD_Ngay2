function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

let products = [
    new Product(1, "Laptop Dell XPS 15", 35000000, 10, "Electronics", true),
    new Product(2, "Tai nghe AirPods Pro", 6500000, 25, "Accessories", true),
    new Product(3, "MacBook Air M2", 25000000, 8, "Electronics", true),
    new Product(4, "Chuột không dây Logitech MX Master 3", 2800000, 18, "Accessories", true),
    new Product(5, "Google Pixel 7", 18000000, 5, "Electronics", true),
    new Product(6, "Smart Watch Series 8", 5000000, 20, "Accessories", true)
];

let getNameAndPrice = (products) => {
    return products.map(product => {
        return {
            name: product.name,
            price: product.price
        }
    })
}

let CheckQuality = (products) => {
    return products.filter(product => {
        return product.quantity > 0;
    })
}

let CheckPrice = (products) => {
    return products.some(product => {
        return product.price > 30000000;
    })
}

let CheckCategory = (products) => {
    return products.every(product =>
        product.category === "Accessories" && product.isAvailable === true
    );
};

let totalInventoryValue = products.reduce((total, product) => {
    return total + product.price * product.quantity;
}, 0);

let printProductIn4 = function (products) {
    for (let product of products) {
        let status = product.isAvailable ? "Đang bán" : "Ngừng bán";
        console.log(product.name + " - " + product.category + " - " + status);
    }
};

let printProductProperties = function (product) {
    for (let key in product) {
        console.log(key + ": " + product[key]);
    }
};

let getSellingProductNames = function (products) {
    let result = [];

    for (let product of products) {
        if (product.isAvailable && product.quantity > 0) {
            result.push(product.name);
        }
    }

    return result;
};


//console.log(getNameAndPrice(products));
//console.log(CheckQuality(products));
//console.log(CheckPrice(products));
//console.log(CheckCategory(products));
//console.log(totalInventoryValue);
//printProductIn4(products);
//printProductProperties(products[0]);
let sellingProducts = getSellingProductNames(products);
console.log(sellingProducts);




