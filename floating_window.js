// Дан массив целых чисел nums и целое число k (где 1 ≤ k ≤ nums.length).
// Найдите максимальную сумму любых k последовательных (соседних) элементов в массиве.

function kElementsMaxSum(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }

  let maxSum = windowSum;

  for (let right = k; right < nums.length; right++) {
    const left = right - k;
    windowSum = windowSum - nums[left] + nums[right];
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}

// Время O(n)
// Память O(1)