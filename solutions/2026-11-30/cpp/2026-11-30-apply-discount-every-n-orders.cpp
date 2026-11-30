```cpp
// Problem: Apply Discount Every n Orders
// Link: https://leetcode.com/problems/apply-discount-every-n-orders/
// Approach:
// We need to store the prices of products for quick lookup. A hash map (unordered_map in C++) is suitable for this.
// We also need to keep track of the number of customers served to determine when to apply the discount.
// The `Cashier` class will store `n`, `discount`, the product-price map, and a customer counter.
// The `getBill` method will calculate the subtotal based on the products and amounts purchased.
// It will then increment the customer counter. If the counter is a multiple of `n`, the discount is applied.
// Finally, the calculated bill (with or without discount) is returned.
// Time Complexity:
// Constructor: O(P), where P is the number of products, to build the price map.
// getBill: O(M), where M is the number of items in the current bill, to calculate the subtotal. The lookup in the hash map is O(1) on average.
// Space Complexity:
// O(P), where P is the number of products, to store the product-price map.
// O(1) for the customer counter.

#include <vector>
#include <unordered_map>

class Cashier {
private:
    int n; // Every nth customer gets a discount
    int discount; // The percentage of discount
    std::unordered_map<int, int> priceMap; // Map to store product ID and its price
    int customerCount; // Counter for the number of customers served

public:
    // Constructor to initialize the Cashier object
    Cashier(int n, int discount, std::vector<int>& products, std::vector<int>& prices) {
        this->n = n;
        this->discount = discount;
        this->customerCount = 0; // Initialize customer count to 0

        // Populate the price map with products and their corresponding prices
        for (size_t i = 0; i < products.size(); ++i) {
            priceMap[products[i]] = prices[i];
        }
    }

    // Method to calculate the bill for a customer
    double getBill(std::vector<int>& product, std::vector<int>& amount) {
        double subtotal = 0.0; // Initialize subtotal for the current bill

        // Calculate the subtotal by summing up the price of each item multiplied by its amount
        for (size_t i = 0; i < product.size(); ++i) {
            // Get the price of the current product from the price map
            int price = priceMap[product[i]];
            // Add the cost of the current item (price * amount) to the subtotal
            subtotal += (double)price * amount[i];
        }

        // Increment the customer count after processing the current bill
        customerCount++;

        // Check if the current customer is eligible for a discount
        if (customerCount % n == 0) {
            // Apply the discount
            // The final bill is the subtotal multiplied by (100 - discount) / 100
            subtotal = subtotal * ((100.0 - discount) / 100.0);
        }

        // Return the final calculated bill
        return subtotal;
    }
};

/**
 * Your Cashier object will be instantiated and called as such:
 * Cashier* obj = new Cashier(n,discount,products,prices);
 * double param_1 = obj->getBill(product,amount);
 */
```