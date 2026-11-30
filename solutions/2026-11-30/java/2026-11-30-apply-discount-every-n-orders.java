/**
 * Problem: Apply Discount Every n Orders
 * Link: https://leetcode.com/problems/apply-discount-every-n-orders/
 *
 * Approach:
 * We need to keep track of the number of customers served to apply the discount correctly.
 * A HashMap will be used to efficiently store and retrieve the prices of products using their IDs.
 * The `n` parameter determines how frequently the discount is applied (every nth customer).
 * The `discount` parameter is the percentage discount to be applied.
 *
 * The `Cashier` class will have:
 * 1. A `HashMap<Integer, Integer>` called `priceMap` to store product IDs and their corresponding prices.
 * 2. An integer `n` to store the discount interval.
 * 3. A double `discount` to store the discount percentage.
 * 4. An integer `customerCount` to track the current customer number.
 *
 * The `Cashier` constructor will initialize these members. It will populate `priceMap` from the input `products` and `prices` arrays.
 *
 * The `getBill` method will:
 * 1. Increment the `customerCount`.
 * 2. Calculate the subtotal by iterating through the `product` and `amount` arrays. For each item, it retrieves the price from `priceMap` and multiplies it by the `amount`.
 * 3. Check if the `customerCount` is a multiple of `n`.
 * 4. If it is, apply the discount: `subtotal * (1 - discount / 100.0)`.
 * 5. Return the final bill amount (either with or without discount).
 *
 * Time Complexity:
 * - Constructor: O(P), where P is the number of products. This is to populate the hash map.
 * - getBill: O(K), where K is the number of items in the customer's bill (length of `product` and `amount` arrays). We iterate through the bill to calculate the subtotal.
 *
 * Space Complexity:
 * - O(P), where P is the number of products, for storing the product prices in the hash map.
 */
class Cashier {

    // HashMap to store product IDs and their prices for efficient lookup.
    private java.util.Map<Integer, Integer> priceMap;
    // The interval at which a discount is applied (every nth customer).
    private int n;
    // The discount percentage.
    private double discount;
    // Counter to keep track of the number of customers served.
    private int customerCount;

    /**
     * Initializes the Cashier object with the discount parameters and product prices.
     *
     * @param n The number of customers after which a discount is applied.
     * @param discount The percentage discount to be applied.
     * @param products An array of product IDs.
     * @param prices An array of corresponding product prices.
     */
    public Cashier(int n, int discount, int[] products, int[] prices) {
        this.n = n;
        this.discount = discount;
        this.customerCount = 0; // Initialize customer count to 0.
        this.priceMap = new java.util.HashMap<>();

        // Populate the priceMap with product IDs and their prices.
        for (int i = 0; i < products.length; i++) {
            priceMap.put(products[i], prices[i]);
        }
    }

    /**
     * Calculates the total bill for a customer, applying a discount if applicable.
     *
     * @param product An array of product IDs purchased by the customer.
     * @param amount An array of the quantities of each product purchased.
     * @return The final bill amount after applying any applicable discount.
     */
    public double getBill(int[] product, int[] amount) {
        // Increment the customer count for each call to getBill.
        customerCount++;

        double subtotal = 0.0;
        // Calculate the subtotal by summing up the price of each item multiplied by its quantity.
        for (int i = 0; i < product.length; i++) {
            int productId = product[i];
            int quantity = amount[i];
            // Retrieve the price of the product from the priceMap.
            int price = priceMap.get(productId);
            subtotal += (double) quantity * price;
        }

        double finalBill = subtotal;
        // Check if the current customer is eligible for a discount (i.e., if customerCount is a multiple of n).
        if (customerCount % n == 0) {
            // Apply the discount. The formula is subtotal * (1 - discount_percentage / 100).
            finalBill = subtotal * (100.0 - discount) / 100.0;
        }

        // Return the final bill amount.
        return finalBill;
    }

    // Main method for testing purposes and demonstrating usage.
    public static void main(String[] args) {
        // Example 1 from the problem description.
        int n = 3;
        int discount = 50;
        int[] products = {1, 2, 3, 4, 5, 6, 7};
        int[] prices = {100, 200, 300, 400, 300, 200, 100};

        Cashier cashier = new Cashier(n, discount, products, prices);

        // First customer
        int[] product1 = {1, 2};
        int[] amount1 = {1, 2};
        System.out.println("Bill 1: " + cashier.getBill(product1, amount1)); // Expected: 500.0

        // Second customer
        int[] product2 = {3, 7};
        int[] amount2 = {10, 10};
        System.out.println("Bill 2: " + cashier.getBill(product2, amount2)); // Expected: 4000.0

        // Third customer (discount applied)
        int[] product3 = {1, 2, 3, 4, 5, 6, 7};
        int[] amount3 = {1, 1, 1, 1, 1, 1, 1};
        System.out.println("Bill 3: " + cashier.getBill(product3, amount3)); // Expected: 800.0

        // Fourth customer
        int[] product4 = {4};
        int[] amount4 = {10};
        System.out.println("Bill 4: " + cashier.getBill(product4, amount4)); // Expected: 4000.0

        // Fifth customer
        int[] product5 = {7, 3};
        int[] amount5 = {10, 10};
        System.out.println("Bill 5: " + cashier.getBill(product5, amount5)); // Expected: 4000.0

        // Sixth customer (discount applied)
        int[] product6 = {7, 5, 3, 1, 6, 4, 2};
        int[] amount6 = {10, 10, 10, 9, 9, 9, 7};
        System.out.println("Bill 6: " + cashier.getBill(product6, amount6)); // Expected: 7350.0

        // Seventh customer
        int[] product7 = {2, 3, 5};
        int[] amount7 = {5, 3, 2};
        System.out.println("Bill 7: " + cashier.getBill(product7, amount7)); // Expected: 2500.0
    }
}
