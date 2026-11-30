// Problem: Apply Discount Every n Orders
// Link: https://leetcode.com/problems/apply-discount-every-n-orders/
// Approach:
// We need to keep track of the customer count to determine when to apply the discount.
// A map (or dictionary) is suitable for storing the prices of products for quick lookups.
// The Cashier class will store the discount criteria (n, discount percentage) and a map of product IDs to prices.
// It will also maintain a counter for the number of customers served.
// The getBill method will iterate through the purchased products and their amounts, calculate the subtotal using the product prices from the map.
// After calculating the subtotal, it will increment the customer counter.
// If the customer count is a multiple of n, the discount will be applied to the subtotal.
// Time Complexity:
// - Constructor: O(P), where P is the number of products, to build the price map.
// - getBill: O(A), where A is the number of items in the current bill, to iterate through the purchased products and calculate the subtotal.
// Space Complexity:
// - Constructor: O(P), where P is the number of products, to store the price map.
// - getBill: O(1) additional space per call, as we only use a few variables to store the subtotal and customer count.

class Cashier {
    /**
     * @param {number} n
     * @param {number} discount
     * @param {number[]} products
     * @param {number[]} prices
     */
    constructor(n, discount, products, prices) {
        // Store the discount interval (every nth customer)
        this.n = n;
        // Store the discount percentage
        this.discount = discount;
        // Create a map to store product prices for efficient lookup
        // Key: product ID, Value: product price
        this.priceMap = new Map();
        for (let i = 0; i < products.length; i++) {
            this.priceMap.set(products[i], prices[i]);
        }
        // Initialize customer counter to 0. This will track the number of calls to getBill.
        this.customerCount = 0;
    }

    /**
     * @param {number[]} product
     * @param {number[]} amount
     * @return {number}
     */
    getBill(product, amount) {
        // Increment the customer counter for each new bill request
        this.customerCount++;

        // Initialize subtotal for the current bill
        let subtotal = 0;

        // Calculate the subtotal by summing up the price of each purchased item
        for (let i = 0; i < product.length; i++) {
            const productId = product[i];
            const quantity = amount[i];
            // Get the price of the product from the map
            const price = this.priceMap.get(productId);
            // Add the cost of this item (price * quantity) to the subtotal
            subtotal += price * quantity;
        }

        // Check if the current customer is eligible for a discount
        // A discount is applied if the customer count is a multiple of 'n'
        if (this.customerCount % this.n === 0) {
            // Calculate the discount amount
            // The formula is: subtotal * ((100 - discount) / 100)
            // We use this formula to directly calculate the final price after discount.
            const discountedPrice = subtotal * (1 - this.discount / 100.0);
            return discountedPrice;
        } else {
            // If no discount is applied, return the original subtotal
            return subtotal;
        }
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n,discount,products,prices)
 * var param_1 = obj.getBill(product,amount)
 */
```