```python
# Problem Summary: Implement a Cashier class that applies a discount to every nth customer.
# Link: https://leetcode.com/problems/apply-discount-every-n-orders/
# Approach:
# 1. Store product prices in a hash map for efficient lookups.
# 2. Maintain a counter for the number of customers.
# 3. In the getBill method:
#    a. Iterate through the purchased products and amounts, calculating the subtotal using the price map.
#    b. Increment the customer counter.
#    c. If the customer counter is a multiple of n, apply the discount to the subtotal.
#    d. Return the final bill amount.
# Time Complexity:
# - Initialization (Cashier constructor): O(P), where P is the number of products, for creating the price map.
# - getBill: O(B), where B is the number of items in the current bill, for iterating through purchased products.
# Space Complexity:
# - O(P) for storing the product prices in a hash map.

class Cashier:

    def __init__(self, n: int, discount: int, products: list[int], prices: list[int]):
        """
        Initializes the Cashier object with n, discount, products, and their prices.
        """
        self.n = n  # The customer number at which the discount is applied
        self.discount = discount  # The percentage discount
        # Create a dictionary to store product prices for quick lookups
        self.price_map = {products[i]: prices[i] for i in range(len(products))}
        self.customer_count = 0  # Counter for the number of customers

    def getBill(self, product: list[int], amount: list[int]) -> float:
        """
        Calculates the total bill for a customer, applying a discount if applicable.
        """
        subtotal = 0.0  # Initialize subtotal for the current bill

        # Calculate the subtotal by iterating through the purchased products and their amounts
        for i in range(len(product)):
            product_id = product[i]
            quantity = amount[i]
            # Get the price of the product from the price map
            price = self.price_map[product_id]
            # Add the cost of this item to the subtotal
            subtotal += price * quantity

        # Increment the customer counter
        self.customer_count += 1

        # Check if the current customer is eligible for a discount
        if self.customer_count % self.n == 0:
            # Apply the discount
            # The formula is: subtotal * ((100 - discount) / 100)
            final_bill = subtotal * (100 - self.discount) / 100.0
        else:
            # No discount for this customer
            final_bill = subtotal

        return final_bill


# Example Usage (as provided in the problem description):
# cashier = Cashier(3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100])
# print(cashier.getBill([1, 2], [1, 2]))  # Output: 500.0
# print(cashier.getBill([3, 7], [10, 10]))  # Output: 4000.0
# print(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]))  # Output: 800.0
# print(cashier.getBill([4], [10]))  # Output: 4000.0
# print(cashier.getBill([7, 3], [10, 10]))  # Output: 4000.0
# print(cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]))  # Output: 7350.0
# print(cashier.getBill([2, 3, 5], [5, 3, 2]))  # Output: 2500.0
```