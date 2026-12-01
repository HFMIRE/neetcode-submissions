class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let i = 0; 
        let j = heights.length; 
        let max = 0 
        while (i < j ) {
            let h = Math.min(heights[i],heights[j])
            let w = j -i; 
            let area = h * w; 
            if (area > max) {
                max = area
            }
            if (heights[i] < heights[j]) {
                i++
            } else {
                j--
            }
        }
        return max
    }
}
