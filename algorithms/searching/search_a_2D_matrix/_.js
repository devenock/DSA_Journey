// Search a 2D Matrix
// You are given an m x n 2-D integer array matrix and an integer target.
// Each row in matrix is sorted in non-decreasing order.
// The first integer of every row is greater than the last integer of the previous row.
// Return true if target exists within matrix or false otherwise.

// Can you write a solution that runs in O(log(m * n)) time?

// SOLUTION:
function searchMatrix(matrix, target) {
  let ROWS = matrix.length;
  let COLS = matrix[0].length;
  let left = 0;
  let right = ROWS * COLS - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    // convert back to matrix
    let row = Math.floor(mid / COLS);
    let col = mid % COLS;

    if (matrix[row][col] == target) {
      return true;
    }

    if (matrix[row][col] > target) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return false;
}
