import { Product } from '@/types';
export function findBestCombination(products: Product[], budget: number): Product[] {
  const dp: number[][] = Array(products.length + 1)
    .fill(0)
    .map(() => Array(budget + 1).fill(0));
  
  for (let i = 1; i <= products.length; i++) {
    const product = products[i - 1];
    for (let j = 0; j <= budget; j++) {
      if (product.price <= j) {
        dp[i][j] = Math.max(
          dp[i - 1][j],
          dp[i - 1][j - product.price] + product.price
        );
      } else {
        dp[i][j] = dp[i - 1][j];
      }
    }
  }
  
  const result: Product[] = [];
  let remainingBudget = budget;
  
  for (let i = products.length; i > 0; i--) {
    if (dp[i][remainingBudget] !== dp[i - 1][remainingBudget]) {
      const product = products[i - 1];
      result.push(product);
      remainingBudget -= product.price;
    }
  }
  
  return result;
}