/**
 * The 63 US-027 cart-combination test cases (TC-027-C01 .. TC-027-C63),
 * transcribed VERBATIM from TST-004 §3's cart-combination table
 * (docs/03-test-design/Test-Case-Set.md, "US-027 cart combinations").
 *
 * Every figure below is copied directly from that table's "Item total",
 * "Tax" and "Total" columns, converted to integer cents — none of it is
 * recomputed here (Requirement 5.4: no new expected results).
 *
 * Only TC-027-C62 carries `expectedToFail`, citing DEF-008, matching the
 * table's "DEF-008" column, which reads "Expected to fail: DEF-008" for
 * that row only; every other row reads "Unknown" and is left unmarked.
 */
export interface CartCombinationCase {
  id: string; // 'TC-027-C01' .. 'TC-027-C63'
  products: string[]; // names, matching REFERENCE_CATALOGUE entries
  expectedItemTotalCents: number;
  expectedTaxCents: number;
  expectedTotalCents: number;
  expectedToFail?: { defId: string; observedBehaviour: string }; // only C62
}

export const CART_COMBINATIONS: CartCombinationCase[] = [
  { id: 'TC-027-C01', products: ['Sauce Labs Bike Light'], expectedItemTotalCents: 999, expectedTaxCents: 80, expectedTotalCents: 1079 },
  { id: 'TC-027-C02', products: ['Sauce Labs Bolt T-Shirt'], expectedItemTotalCents: 1599, expectedTaxCents: 128, expectedTotalCents: 1727 },
  { id: 'TC-027-C03', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'], expectedItemTotalCents: 2598, expectedTaxCents: 208, expectedTotalCents: 2806 },
  { id: 'TC-027-C04', products: ['Sauce Labs Onesie'], expectedItemTotalCents: 799, expectedTaxCents: 64, expectedTotalCents: 863 },
  { id: 'TC-027-C05', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie'], expectedItemTotalCents: 1798, expectedTaxCents: 144, expectedTotalCents: 1942 },
  { id: 'TC-027-C06', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie'], expectedItemTotalCents: 2398, expectedTaxCents: 192, expectedTotalCents: 2590 },
  { id: 'TC-027-C07', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie'], expectedItemTotalCents: 3397, expectedTaxCents: 272, expectedTotalCents: 3669 },
  { id: 'TC-027-C08', products: ['Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 1599, expectedTaxCents: 128, expectedTotalCents: 1727 },
  { id: 'TC-027-C09', products: ['Sauce Labs Bike Light', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 2598, expectedTaxCents: 208, expectedTotalCents: 2806 },
  { id: 'TC-027-C10', products: ['Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 3198, expectedTaxCents: 256, expectedTotalCents: 3454 },
  { id: 'TC-027-C11', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 4197, expectedTaxCents: 336, expectedTotalCents: 4533 },
  { id: 'TC-027-C12', products: ['Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 2398, expectedTaxCents: 192, expectedTotalCents: 2590 },
  { id: 'TC-027-C13', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 3397, expectedTaxCents: 272, expectedTotalCents: 3669 },
  { id: 'TC-027-C14', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 3997, expectedTaxCents: 320, expectedTotalCents: 4317 },
  { id: 'TC-027-C15', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)'], expectedItemTotalCents: 4996, expectedTaxCents: 400, expectedTotalCents: 5396 },
  { id: 'TC-027-C16', products: ['Sauce Labs Backpack'], expectedItemTotalCents: 2999, expectedTaxCents: 240, expectedTotalCents: 3239 },
  { id: 'TC-027-C17', products: ['Sauce Labs Bike Light', 'Sauce Labs Backpack'], expectedItemTotalCents: 3998, expectedTaxCents: 320, expectedTotalCents: 4318 },
  { id: 'TC-027-C18', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Backpack'], expectedItemTotalCents: 4598, expectedTaxCents: 368, expectedTotalCents: 4966 },
  { id: 'TC-027-C19', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Backpack'], expectedItemTotalCents: 5597, expectedTaxCents: 448, expectedTotalCents: 6045 },
  { id: 'TC-027-C20', products: ['Sauce Labs Onesie', 'Sauce Labs Backpack'], expectedItemTotalCents: 3798, expectedTaxCents: 304, expectedTotalCents: 4102 },
  { id: 'TC-027-C21', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Sauce Labs Backpack'], expectedItemTotalCents: 4797, expectedTaxCents: 384, expectedTotalCents: 5181 },
  { id: 'TC-027-C22', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Backpack'], expectedItemTotalCents: 5397, expectedTaxCents: 432, expectedTotalCents: 5829 },
  { id: 'TC-027-C23', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Backpack'], expectedItemTotalCents: 6396, expectedTaxCents: 512, expectedTotalCents: 6908 },
  { id: 'TC-027-C24', products: ['Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 4598, expectedTaxCents: 368, expectedTotalCents: 4966 },
  { id: 'TC-027-C25', products: ['Sauce Labs Bike Light', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 5597, expectedTaxCents: 448, expectedTotalCents: 6045 },
  { id: 'TC-027-C26', products: ['Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 6197, expectedTaxCents: 496, expectedTotalCents: 6693 },
  { id: 'TC-027-C27', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 7196, expectedTaxCents: 576, expectedTotalCents: 7772 },
  { id: 'TC-027-C28', products: ['Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 5397, expectedTaxCents: 432, expectedTotalCents: 5829 },
  { id: 'TC-027-C29', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 6396, expectedTaxCents: 512, expectedTotalCents: 6908 },
  { id: 'TC-027-C30', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 6996, expectedTaxCents: 560, expectedTotalCents: 7556 },
  { id: 'TC-027-C31', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack'], expectedItemTotalCents: 7995, expectedTaxCents: 640, expectedTotalCents: 8635 },
  { id: 'TC-027-C32', products: ['Sauce Labs Fleece Jacket'], expectedItemTotalCents: 4999, expectedTaxCents: 400, expectedTotalCents: 5399 },
  { id: 'TC-027-C33', products: ['Sauce Labs Bike Light', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 5998, expectedTaxCents: 480, expectedTotalCents: 6478 },
  { id: 'TC-027-C34', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 6598, expectedTaxCents: 528, expectedTotalCents: 7126 },
  { id: 'TC-027-C35', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 7597, expectedTaxCents: 608, expectedTotalCents: 8205 },
  { id: 'TC-027-C36', products: ['Sauce Labs Onesie', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 5798, expectedTaxCents: 464, expectedTotalCents: 6262 },
  { id: 'TC-027-C37', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 6797, expectedTaxCents: 544, expectedTotalCents: 7341 },
  { id: 'TC-027-C38', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 7397, expectedTaxCents: 592, expectedTotalCents: 7989 },
  { id: 'TC-027-C39', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8396, expectedTaxCents: 672, expectedTotalCents: 9068 },
  { id: 'TC-027-C40', products: ['Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 6598, expectedTaxCents: 528, expectedTotalCents: 7126 },
  { id: 'TC-027-C41', products: ['Sauce Labs Bike Light', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 7597, expectedTaxCents: 608, expectedTotalCents: 8205 },
  { id: 'TC-027-C42', products: ['Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8197, expectedTaxCents: 656, expectedTotalCents: 8853 },
  { id: 'TC-027-C43', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 9196, expectedTaxCents: 736, expectedTotalCents: 9932 },
  { id: 'TC-027-C44', products: ['Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 7397, expectedTaxCents: 592, expectedTotalCents: 7989 },
  { id: 'TC-027-C45', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8396, expectedTaxCents: 672, expectedTotalCents: 9068 },
  { id: 'TC-027-C46', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8996, expectedTaxCents: 720, expectedTotalCents: 9716 },
  { id: 'TC-027-C47', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 9995, expectedTaxCents: 800, expectedTotalCents: 10795 },
  { id: 'TC-027-C48', products: ['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 7998, expectedTaxCents: 640, expectedTotalCents: 8638 },
  { id: 'TC-027-C49', products: ['Sauce Labs Bike Light', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8997, expectedTaxCents: 720, expectedTotalCents: 9717 },
  { id: 'TC-027-C50', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 9597, expectedTaxCents: 768, expectedTotalCents: 10365 },
  { id: 'TC-027-C51', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 10596, expectedTaxCents: 848, expectedTotalCents: 11444 },
  { id: 'TC-027-C52', products: ['Sauce Labs Onesie', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 8797, expectedTaxCents: 704, expectedTotalCents: 9501 },
  { id: 'TC-027-C53', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 9796, expectedTaxCents: 784, expectedTotalCents: 10580 },
  { id: 'TC-027-C54', products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 10396, expectedTaxCents: 832, expectedTotalCents: 11228 },
  { id: 'TC-027-C55', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 11395, expectedTaxCents: 912, expectedTotalCents: 12307 },
  { id: 'TC-027-C56', products: ['Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 9597, expectedTaxCents: 768, expectedTotalCents: 10365 },
  { id: 'TC-027-C57', products: ['Sauce Labs Bike Light', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 10596, expectedTaxCents: 848, expectedTotalCents: 11444 },
  { id: 'TC-027-C58', products: ['Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 11196, expectedTaxCents: 896, expectedTotalCents: 12092 },
  { id: 'TC-027-C59', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 12195, expectedTaxCents: 976, expectedTotalCents: 13171 },
  { id: 'TC-027-C60', products: ['Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 10396, expectedTaxCents: 832, expectedTotalCents: 11228 },
  { id: 'TC-027-C61', products: ['Sauce Labs Bike Light', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 11395, expectedTaxCents: 912, expectedTotalCents: 12307 },
  {
    id: 'TC-027-C62',
    products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'],
    expectedItemTotalCents: 11995,
    expectedTaxCents: 960,
    expectedTotalCents: 12955,
    expectedToFail: {
      defId: 'DEF-008',
      observedBehaviour: 'Item total shown as a floating-point value such as "$119.94999999999999" instead of $119.95',
    },
  },
  { id: 'TC-027-C63', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 12994, expectedTaxCents: 1040, expectedTotalCents: 14034 },
];
