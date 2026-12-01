// In js we can't see where is wrong in code before the execution of code. 
// in this function i used price but in parameter product.price is not declared
// so i am getting output after the execution.

function getDiscountedPrice(product, discount) {
    return product.price - (discount * product.price)
}

const product = {
    name: "cloth", 
    description: "T-shirt", 
    // price: "100"
}

console.log(getDiscountedPrice(product, 0.2))

