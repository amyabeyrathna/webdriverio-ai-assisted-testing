# Shopping Cart Test Cases

## 1. Requirement Summary

A customer can add products to a cart, remove selected products, and review the cart before checkout.

## 2. Key Risks

- Cart contents may not reflect add/remove actions accurately.
- Removing one product might unintentionally remove another.
- Empty-cart behavior and repeated-add/quantity rules are unspecified.

## 3. Test Scenarios

### Positive

- Add and review one product.
- Add and review multiple products.
- Remove one product while preserving another.

### Edge and boundary

- Review an empty cart.
- Remove the last product.

## 4. Detailed Test Cases

### TC-CART-001: Add and review one product

| Field | Details |
|---|---|
| Category | Positive |
| Preconditions | Customer can access the product list and cart. |
| Test Steps | 1. Add one available product. 2. Open the cart. |
| Test Data | One available product |
| Expected Result | The selected product is listed in the cart. |
| Priority | P1 |
| Automation Candidate | Yes |
| Notes | Core workflow. |

### TC-CART-002: Add and review multiple products

| Field | Details |
|---|---|
| Category | Positive |
| Preconditions | Customer can access the product list and cart. |
| Test Steps | 1. Add two different products. 2. Open the cart. |
| Test Data | Two available products |
| Expected Result | Both selected products are listed; no unselected products are listed. |
| Priority | P1 |
| Automation Candidate | Yes |
| Notes | Verify product identity, not only count. |

### TC-CART-003: Remove one product while retaining another

| Field | Details |
|---|---|
| Category | Positive |
| Preconditions | Cart contains at least two different products. |
| Test Steps | 1. Remove one product from the cart. 2. Review the cart. |
| Test Data | Two available products |
| Expected Result | The removed product is absent and the other product remains. |
| Priority | P1 |
| Automation Candidate | Yes |
| Notes | Core remove behavior. |

### TC-CART-004: Remove the last product and review the empty cart

| Field | Details |
|---|---|
| Category | Edge |
| Preconditions | Cart contains exactly one product. |
| Test Steps | 1. Remove the product. 2. Review the cart. |
| Test Data | One available product |
| Expected Result | The removed product is no longer listed; no products remain in the cart. |
| Priority | P1 |
| Automation Candidate | Yes |
| Notes | Exact empty-state text/UI is unspecified. |

### TC-CART-005: Review a cart with no products

| Field | Details |
|---|---|
| Category | Boundary |
| Preconditions | Cart contains no products. |
| Test Steps | 1. Open the cart. |
| Test Data | None |
| Expected Result | No products are listed. |
| Priority | P2 |
| Automation Candidate | Yes |
| Notes | Empty-state messaging is not asserted. |

## 5. Automation Recommendations

TC-CART-001 through TC-CART-004 are good WebdriverIO regression candidates because they cover the central, repeatable cart workflow. Implement using the existing Page Object Model and assert product identity and final cart contents.

## 6. Requirement Gaps and Clarifications

- Is authentication required before cart use?
- What should happen when the same product is added more than once (duplicate line or quantity increase)?
- What empty-cart message or controls are required?
- Should cart contents persist across navigation, refresh, or sign-out?
- Are quantity limits, price totals, or checkout behavior in scope?

These are not assumed as acceptance criteria in the cases above.

## 7. Coverage Summary

Covered: adding one or multiple products, reviewing selected contents, removing one or the last product, and reviewing a zero-item cart. Duplicate-add behavior, persistence, pricing, and checkout integration are unspecified and are not asserted.
