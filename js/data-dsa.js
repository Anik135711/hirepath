// Dedicated Topic-Wise DSA Prep Sheet — Curated Placement Roadmap
window.DSA_TOPICS = [
  {
    id: 'arrays',
    title: 'Arrays & Hashing',
    desc: 'Prefix sums, frequency maps, Kadane’s algorithm, matrix & interval classics.',
    problems: [
      {
        id: 'arr-1', title: 'Two Sum', difficulty: 'Easy', pattern: 'Hash Map',
        companies: ['Amazon', 'Google', 'TCS', 'Infosys'], time: '15m',
        statement: 'Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target. You may assume exactly one valid answer exists, and you may not use the same element twice.',
        constraints: ['2 ≤ nums.length ≤ 10⁴', '−10⁹ ≤ nums[i], target ≤ 10⁹'],
        examples: [{ input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explain: 'nums[0] + nums[1] = 2 + 7 = 9.' }],
        hints: ['Brute force checks every pair in O(n²).', 'Store each seen value → index in a hash map and check if (target - num) already exists.'],
        approach: 'Iterate once through nums. For each element x, compute complement = target - x. If complement exists in our hash map, return [seen[complement], i]. Otherwise record seen[x] = i.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def twoSum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen:
            return [seen[comp], i]
        seen[x] = i
    return []`,
          java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (seen.containsKey(comp)) {
                return new int[]{seen.get(comp), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
          cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int comp = target - nums[i];
        if (seen.count(comp)) return {seen[comp], i};
        seen[nums[i]] = i;
    }
    return {};
}`
        }
      },
      {
        id: 'arr-2', title: 'Best Time to Buy & Sell Stock', difficulty: 'Easy', pattern: 'Running Min',
        companies: ['Amazon', 'Microsoft', 'Accenture'], time: '15m',
        statement: 'Given an array prices where prices[i] is the price of a stock on day i, maximize your profit by choosing a single day to buy and a future day to sell. Return 0 if no profit is possible.',
        constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
        examples: [{ input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5', explain: 'Buy on day 2 (price 1), sell on day 5 (price 6).' }],
        hints: ['Track the minimum price seen so far as you scan left to right.', 'At each day, compute profit = price - min_price and update max_profit.'],
        approach: 'Keep minPrice initialized to infinity and maxProfit = 0. For each price, update minPrice = min(minPrice, price) and maxProfit = max(maxProfit, price - minPrice).',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def maxProfit(prices):
    min_price = float('inf')
    best = 0
    for p in prices:
        min_price = min(min_price, p)
        best = max(best, p - min_price)
    return best`,
          java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE, best = 0;
        for (int p : prices) {
            minPrice = Math.min(minPrice, p);
            best = Math.max(best, p - minPrice);
        }
        return best;
    }
}`,
          cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, best = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        best = max(best, p - minPrice);
    }
    return best;
}`
        }
      },
      {
        id: 'arr-3', title: 'Maximum Subarray (Kadane’s Algorithm)', difficulty: 'Medium', pattern: 'Kadane / DP',
        companies: ['Microsoft', 'Amazon', 'Flipkart', 'TCS'], time: '20m',
        statement: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.',
        constraints: ['1 ≤ nums.length ≤ 10⁵', '−10⁴ ≤ nums[i] ≤ 10⁴'],
        examples: [{ input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', explain: 'Subarray [4, -1, 2, 1] has sum 6.' }],
        hints: ['At index i, either extend the previous subarray or start fresh from nums[i].', 'curr = max(nums[i], curr + nums[i]).'],
        approach: 'Maintain currSum and bestSum both initialized to nums[0]. For each subsequent element x, decide whether extending helps or starting anew is better: currSum = max(x, currSum + x). Update bestSum.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def maxSubArray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
          java: `class Solution {
    public int maxSubArray(int[] nums) {
        int curr = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curr = Math.max(nums[i], curr + nums[i]);
            best = Math.max(best, curr);
        }
        return best;
    }
}`,
          cpp: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`
        }
      },
      {
        id: 'arr-4', title: 'Product of Array Except Self', difficulty: 'Medium', pattern: 'Prefix / Suffix',
        companies: ['Amazon', 'Atlassian', 'Microsoft'], time: '25m',
        statement: 'Given an integer array nums, return an array answer such that answer[i] equals the product of all elements of nums except nums[i], without using division.',
        constraints: ['2 ≤ nums.length ≤ 10⁵', '−30 ≤ nums[i] ≤ 30'],
        examples: [{ input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]', explain: 'Each slot multiplies prefix product and suffix product.' }],
        hints: ['Compute prefix products in a forward pass.', 'Multiply by running suffix product in a backward pass using O(1) extra space.'],
        approach: 'Fill res[i] with product of all elements to the left of i. Then traverse from right to left keeping a running suffix product and multiply res[i] *= right.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def productExceptSelf(nums):
    n = len(nums)
    res = [1] * n
    left = 1
    for i in range(n):
        res[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        res[i] *= right
        right *= nums[i]
    return res`,
          java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        int left = 1;
        for (int i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }
        return res;
    }
}`,
          cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size(), left = 1, right = 1;
    vector<int> res(n, 1);
    for (int i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }
    for (int i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }
    return res;
}`
        }
      },
      {
        id: 'arr-5', title: 'Subarray Sum Equals K', difficulty: 'Medium', pattern: 'Prefix Sum + HashMap',
        companies: ['Google', 'Amazon', 'TCS', 'Infosys'], time: '25m',
        statement: 'Given an array of integers nums (may include negatives) and an integer k, return the total number of contiguous subarrays whose sum equals k.',
        constraints: ['1 ≤ nums.length ≤ 2×10⁴', '−1000 ≤ nums[i] ≤ 1000'],
        examples: [{ input: 'nums = [1, 1, 1], k = 2', output: '2', explain: '[1,1] at indices (0..1) and (1..2).' }],
        hints: ['Sliding window fails because negative numbers are allowed.', 'If prefix[j] - prefix[i] == k, then prefix[i] == prefix[j] - k.'],
        approach: 'Maintain running prefix sum and a map freq storing count of each prefix sum seen (seed {0: 1}). At each element, add freq[prefix - k] to count, then increment freq[prefix].',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def subarraySum(nums, k):
    freq = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return count`,
          java: `class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int prefix = 0, count = 0;
        for (int x : nums) {
            prefix += x;
            count += freq.getOrDefault(prefix - k, 0);
            freq.put(prefix, freq.getOrDefault(prefix, 0) + 1);
        }
        return count;
    }
}`,
          cpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> freq{{0, 1}};
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        if (freq.count(prefix - k)) count += freq[prefix - k];
        freq[prefix]++;
    }
    return count;
}`
        }
      },
      {
        id: 'arr-6', title: 'Merge Intervals', difficulty: 'Medium', pattern: 'Sorting + Intervals',
        companies: ['Google', 'Atlassian', 'Flipkart'], time: '20m',
        statement: 'Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return the non-overlapping result.',
        constraints: ['1 ≤ intervals.length ≤ 10⁴', '0 ≤ start ≤ end ≤ 10⁴'],
        examples: [{ input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explain: '[1,3] and [2,6] overlap → [1,6].' }],
        hints: ['Sort intervals by start time first.', 'Compare current start with previous merged end.'],
        approach: 'Sort by start. Push the first interval into merged. For each subsequent interval [s, e], if s <= merged.back()[1], extend end with max(end, e); else append [s, e].',
        tc: 'O(n log n)', sc: 'O(n)',
        code: {
          python: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    return merged`,
          java: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        res.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] last = res.get(res.size() - 1);
            if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
            else res.add(intervals[i]);
        }
        return res.toArray(new int[0][]);
    }
}`,
          cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res{intervals[0]};
    for (int i = 1; i < intervals.size(); i++) {
        if (intervals[i][0] <= res.back()[1])
            res.back()[1] = max(res.back()[1], intervals[i][1]);
        else res.push_back(intervals[i]);
    }
    return res;
}`
        }
      },
      {
        id: 'arr-7', title: 'Longest Consecutive Sequence', difficulty: 'Medium', pattern: 'Hash Set',
        companies: ['Google', 'Amazon', 'Microsoft'], time: '25m',
        statement: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.',
        constraints: ['0 ≤ nums.length ≤ 10⁵'],
        examples: [{ input: 'nums = [100, 4, 200, 1, 3, 2]', output: '4', explain: 'Longest sequence is [1, 2, 3, 4].' }],
        hints: ['Put all numbers into a HashSet for O(1) lookup.', 'Only begin counting when (num - 1) is NOT in the set — guarantees each number is visited at most twice.'],
        approach: 'Convert nums to a set. For each number x, if x-1 is absent, expand x, x+1, x+2... while present and track max length.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def longestConsecutive(nums):
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y in s:
                y += 1
            best = max(best, y - x)
    return best`,
          java: `class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> s = new HashSet<>();
        for (int x : nums) s.add(x);
        int best = 0;
        for (int x : s) {
            if (!s.contains(x - 1)) {
                int y = x;
                while (s.contains(y)) y++;
                best = Math.max(best, y - x);
            }
        }
        return best;
    }
}`,
          cpp: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int y = x;
            while (s.count(y)) y++;
            best = max(best, y - x);
        }
    }
    return best;
}`
        }
      }
    ]
  },
  {
    id: 'two-pointers',
    title: 'Two Pointers & Sliding Window',
    desc: 'In-place convergence, variable window expansion/shrinking, trapping water.',
    problems: [
      {
        id: 'tp-1', title: 'Valid Palindrome', difficulty: 'Easy', pattern: 'Two Pointers',
        companies: ['TCS', 'Wipro', 'Cognizant', 'Accenture'], time: '10m',
        statement: 'Given a string s, return true if it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters.',
        constraints: ['1 ≤ s.length ≤ 2×10⁵'],
        examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: 'true', explain: '"amanaplanacanalpanama" reads the same both ways.' }],
        hints: ['Place pointers at start and end; skip non-alphanumeric characters.'],
        approach: 'Move l right and r left skipping non-alnum chars. Compare lowercased characters; return false on mismatch.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def isPalindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum(): l += 1
        while l < r and not s[r].isalnum(): r -= 1
        if s[l].lower() != s[r].lower(): return False
        l += 1; r -= 1
    return True`,
          java: `class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }
}`,
          cpp: `bool isPalindrome(string s) {
    int l = 0, r = s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum(s[l])) l++;
        while (l < r && !isalnum(s[r])) r--;
        if (tolower(s[l]) != tolower(s[r])) return false;
        l++; r--;
    }
    return true;
}`
        }
      },
      {
        id: 'tp-2', title: '3Sum', difficulty: 'Medium', pattern: 'Sort + Two Pointers',
        companies: ['Amazon', 'Microsoft', 'Flipkart'], time: '30m',
        statement: 'Return all unique triplets [nums[i], nums[j], nums[k]] such that i ≠ j ≠ k and their sum equals 0.',
        constraints: ['3 ≤ nums.length ≤ 3000'],
        examples: [{ input: 'nums = [-1, 0, 1, 2, -1, -4]', output: '[[-1,-1,2],[-1,0,1]]', explain: 'Duplicates are skipped.' }],
        hints: ['Sort the array first, fix i, then run Two Sum on (i+1 .. n-1).', 'Skip duplicate values at i, l, and r.'],
        approach: 'Sort nums. For each i (skipping duplicates), use two pointers l=i+1, r=n-1. Adjust l or r based on sum comparison with 0.',
        tc: 'O(n²)', sc: 'O(1)',
        code: {
          python: `def threeSum(nums):
    nums.sort()
    res, n = [], len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
    return res`,
          java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int s = nums[i] + nums[l] + nums[r];
                if (s < 0) l++;
                else if (s > 0) r--;
                else {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                    l++; r--;
                    while (l < r && nums[l] == nums[l - 1]) l++;
                }
            }
        }
        return res;
    }
}`,
          cpp: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    for (int i = 0; i < (int)nums.size() - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = nums.size() - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                res.push_back({nums[i], nums[l], nums[r]});
                l++; r--;
                while (l < r && nums[l] == nums[l - 1]) l++;
            }
        }
    }
    return res;
}`
        }
      },
      {
        id: 'tp-3', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', pattern: 'Sliding Window',
        companies: ['Amazon', 'Google', 'Atlassian', 'Microsoft'], time: '20m',
        statement: 'Given a string s, find the length of the longest substring without duplicate characters.',
        constraints: ['0 ≤ s.length ≤ 5×10⁴'],
        examples: [{ input: 's = "abcabcbb"', output: '3', explain: 'Answer is "abc", length 3.' }],
        hints: ['Store the last seen index of each character.', 'Jump left pointer past lastSeen[ch] when inside the window.'],
        approach: 'Expand right pointer r over s. If s[r] was seen at index ≥ l, set l = lastSeen[s[r]] + 1. Update lastSeen[s[r]] = r and best = max(best, r - l + 1).',
        tc: 'O(n)', sc: 'O(min(n, Σ))',
        code: {
          python: `def lengthOfLongestSubstring(s):
    last = {}
    l = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        best = max(best, r - l + 1)
    return best`,
          java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char ch = s.charAt(r);
            if (last.containsKey(ch) && last.get(ch) >= l) l = last.get(ch) + 1;
            last.put(ch, r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
          cpp: `int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < s.size(); r++) {
        if (last[s[r]] >= l) l = last[s[r]] + 1;
        last[s[r]] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`
        }
      },
      {
        id: 'tp-4', title: 'Trapping Rain Water', difficulty: 'Hard', pattern: 'Two Pointers',
        companies: ['Amazon', 'Google', 'Flipkart', 'Microsoft'], time: '35m',
        statement: 'Given n non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.',
        constraints: ['1 ≤ n ≤ 2×10⁴', '0 ≤ height[i] ≤ 10⁵'],
        examples: [{ input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explain: 'Total trapped water is 6 units.' }],
        hints: ['Water at index i equals min(maxLeft, maxRight) - height[i].', 'Move the pointer on the smaller side using O(1) space.'],
        approach: 'Keep l, r, leftMax, rightMax. Always advance the smaller side because its max bounds the water level regardless of the opposite side.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def trap(height):
    l, r = 0, len(height) - 1
    left_max = right_max = water = 0
    while l < r:
        if height[l] < height[r]:
            left_max = max(left_max, height[l])
            water += left_max - height[l]
            l += 1
        else:
            right_max = max(right_max, height[r])
            water += right_max - height[r]
            r -= 1
    return water`,
          java: `class Solution {
    public int trap(int[] h) {
        int l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0;
        while (l < r) {
            if (h[l] < h[r]) { lm = Math.max(lm, h[l]); water += lm - h[l++]; }
            else { rm = Math.max(rm, h[r]); water += rm - h[r--]; }
        }
        return water;
    }
}`,
          cpp: `int trap(vector<int>& h) {
    int l = 0, r = h.size() - 1, lm = 0, rm = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) { lm = max(lm, h[l]); water += lm - h[l++]; }
        else { rm = max(rm, h[r]); water += rm - h[r--]; }
    }
    return water;
}`
        }
      }
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    desc: 'Classic search, rotated arrays, and Binary Search on Answer space.',
    problems: [
      {
        id: 'bs-1', title: 'Binary Search', difficulty: 'Easy', pattern: 'Classic BS',
        companies: ['TCS', 'Infosys', 'Wipro'], time: '10m',
        statement: 'Given a sorted array nums and a target, return its index if found, otherwise -1. Must run in O(log n).',
        constraints: ['1 ≤ nums.length ≤ 10⁴'],
        examples: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explain: '9 is at index 4.' }],
        hints: ['Use mid = l + (r - l) // 2 to avoid integer overflow.'],
        approach: 'Standard iterative binary search shrinking [l, r] by half each iteration.',
        tc: 'O(log n)', sc: 'O(1)',
        code: {
          python: `def search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = l + (r - l) // 2
        if nums[mid] == target: return mid
        if nums[mid] < target: l = mid + 1
        else: r = mid - 1
    return -1`,
          java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
}`,
          cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`
        }
      },
      {
        id: 'bs-2', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', pattern: 'Modified BS',
        companies: ['Amazon', 'Microsoft', 'Flipkart', 'Google'], time: '25m',
        statement: 'Search for target in a strictly increasing array rotated at an unknown pivot, returning its index or -1 in O(log n).',
        constraints: ['1 ≤ nums.length ≤ 5000'],
        examples: [{ input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4', explain: 'Pivot occurred after 7.' }],
        hints: ['At every mid, at least ONE half (left or right) is guaranteed to be sorted.'],
        approach: 'Determine which half is sorted via nums[l] <= nums[mid]. Check whether target lies inside that sorted range and discard the other half.',
        tc: 'O(log n)', sc: 'O(1)',
        code: {
          python: `def searchRotated(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target: return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]: r = mid - 1
            else: l = mid + 1
        else:
            if nums[mid] < target <= nums[r]: l = mid + 1
            else: r = mid - 1
    return -1`,
          java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
}`,
          cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`
        }
      },
      {
        id: 'bs-3', title: 'Koko Eating Bananas', difficulty: 'Medium', pattern: 'BS on Answer',
        companies: ['Google', 'Flipkart', 'Infosys'], time: '25m',
        statement: 'Given banana piles and h hours, find the minimum integer eating speed k (bananas/hour) to finish all piles within h hours.',
        constraints: ['1 ≤ piles.length ≤ 10⁴', 'piles.length ≤ h ≤ 10⁹'],
        examples: [{ input: 'piles = [3,6,7,11], h = 8', output: '4', explain: 'At k=4: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8.' }],
        hints: ['If speed k works, every speed > k also works (monotonic!).', 'Binary search k in [1, max(piles)].'],
        approach: 'Binary search answer k between 1 and max(piles). Compute total hours using ceiling division (p + k - 1) // k.',
        tc: 'O(n log M)', sc: 'O(1)',
        code: {
          python: `def minEatingSpeed(piles, h):
    l, r = 1, max(piles)
    while l < r:
        mid = (l + r) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h: r = mid
        else: l = mid + 1
    return l`,
          java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int l = 1, r = 0;
        for (int p : piles) r = Math.max(r, p);
        while (l < r) {
            int mid = l + (r - l) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1L) / mid;
            if (hours <= h) r = mid;
            else l = mid + 1;
        }
        return l;
    }
}`,
          cpp: `int minEatingSpeed(vector<int>& piles, int h) {
    int l = 1, r = *max_element(piles.begin(), piles.end());
    while (l < r) {
        int mid = l + (r - l) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1LL) / mid;
        if (hours <= h) r = mid;
        else l = mid + 1;
    }
    return l;
}`
        }
      }
    ]
  },
  {
    id: 'strings',
    title: 'Strings',
    desc: 'Anagrams, frequency grouping, palindromic substrings & parsing.',
    problems: [
      {
        id: 'str-1', title: 'Valid Anagram', difficulty: 'Easy', pattern: 'Frequency Count',
        companies: ['TCS', 'Wipro', 'Cognizant', 'Amazon'], time: '10m',
        statement: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
        constraints: ['1 ≤ s.length, t.length ≤ 5×10⁴'],
        examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true', explain: 'Identical character counts.' }],
        hints: ['Use a fixed size-26 count array for lowercase English letters.'],
        approach: 'Increment counts for s and decrement for t. Return true iff all counts return to 0.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def isAnagram(s, t):
    if len(s) != len(t): return False
    cnt = [0] * 26
    for a, b in zip(s, t):
        cnt[ord(a) - 97] += 1
        cnt[ord(b) - 97] -= 1
    return all(c == 0 for c in cnt)`,
          java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            cnt[s.charAt(i) - 'a']++;
            cnt[t.charAt(i) - 'a']--;
        }
        for (int c : cnt) if (c != 0) return false;
        return true;
    }
}`,
          cpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int cnt[26] = {0};
    for (int i = 0; i < s.size(); i++) { cnt[s[i]-'a']++; cnt[t[i]-'a']--; }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`
        }
      },
      {
        id: 'str-2', title: 'Group Anagrams', difficulty: 'Medium', pattern: 'Hashing Key',
        companies: ['Amazon', 'Atlassian', 'Google'], time: '20m',
        statement: 'Given an array of strings strs, group the anagrams together in any order.',
        constraints: ['1 ≤ strs.length ≤ 10⁴'],
        examples: [{ input: '["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]', explain: 'Same sorted key or char-count signature.' }],
        hints: ['Use a 26-int tuple or sorted string as the HashMap key.'],
        approach: 'Compute canonical key (sorted word or frequency tuple) for each string and bucket into a dictionary.',
        tc: 'O(n · k)', sc: 'O(n · k)',
        code: {
          python: `from collections import defaultdict
def groupAnagrams(strs):
    groups = defaultdict(list)
    for w in strs:
        cnt = [0] * 26
        for c in w: cnt[ord(c) - 97] += 1
        groups[tuple(cnt)].append(w)
    return list(groups.values())`,
          java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String w : strs) {
            char[] a = w.toCharArray();
            Arrays.sort(a);
            String key = new String(a);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(map.values());
    }
}`,
          cpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (auto& w : strs) {
        string key = w;
        sort(key.begin(), key.end());
        mp[key].push_back(w);
    }
    vector<vector<string>> res;
    for (auto& p : mp) res.push_back(move(p.second));
    return res;
}`
        }
      },
      {
        id: 'str-3', title: 'Longest Palindromic Substring', difficulty: 'Medium', pattern: 'Expand Around Center',
        companies: ['Amazon', 'Microsoft', 'TCS'], time: '25m',
        statement: 'Given a string s, return the longest palindromic substring in s.',
        constraints: ['1 ≤ s.length ≤ 1000'],
        examples: [{ input: 's = "babad"', output: '"bab"', explain: '"aba" is also valid.' }],
        hints: ['Every palindrome expands symmetrically from 1 char (odd) or 2 chars (even).'],
        approach: 'For each index i, expand outward around (i, i) and (i, i+1) while s[l] == s[r]. Track longest bounds.',
        tc: 'O(n²)', sc: 'O(1)',
        code: {
          python: `def longestPalindrome(s):
    start = end = 0
    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1; r += 1
        return l + 1, r - 1
    for i in range(len(s)):
        for l, r in (expand(i, i), expand(i, i + 1)):
            if r - l > end - start:
                start, end = l, r
    return s[start:end + 1]`,
          java: `class Solution {
    public String longestPalindrome(String s) {
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            int l1 = expand(s, i, i), l2 = expand(s, i, i + 1);
            int len = Math.max(l1, l2);
            if (len > end - start) {
                start = i - (len - 1) / 2;
                end = i + len / 2;
            }
        }
        return s.substring(start, end + 1);
    }
    int expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
        return r - l - 1;
    }
}`,
          cpp: `string longestPalindrome(string s) {
    int st = 0, best = 1, n = s.size();
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        if (r - l - 1 > best) { st = l + 1; best = r - l - 1; }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i + 1); }
    return s.substr(st, best);
}`
        }
      }
    ]
  },
  {
    id: 'linked-list',
    title: 'Linked List',
    desc: 'Reversal, fast/slow pointers, merging, and LRU Cache foundation.',
    problems: [
      {
        id: 'll-1', title: 'Reverse Linked List', difficulty: 'Easy', pattern: 'Pointer Rewiring',
        companies: ['Microsoft', 'Amazon', 'TCS', 'Cognizant'], time: '15m',
        statement: 'Given the head of a singly linked list, reverse the list and return the new head.',
        constraints: ['0 ≤ nodes ≤ 5000'],
        examples: [{ input: '1 -> 2 -> 3 -> 4 -> 5', output: '5 -> 4 -> 3 -> 2 -> 1', explain: 'Reverse next links in-place.' }],
        hints: ['Maintain prev, curr, and temp = curr.next before rewiring.'],
        approach: 'Iteratively point curr.next = prev, advance prev = curr and curr = nextTemp until curr is null.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
}`,
          cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`
        }
      },
      {
        id: 'll-2', title: 'Linked List Cycle (Floyd’s Tortoise & Hare)', difficulty: 'Easy', pattern: 'Fast & Slow Pointers',
        companies: ['Amazon', 'Microsoft', 'Accenture'], time: '15m',
        statement: 'Return true if a singly linked list contains a cycle, else false, using O(1) space.',
        constraints: ['0 ≤ nodes ≤ 10⁴'],
        examples: [{ input: '3 -> 2 -> 0 -> -4 (tail connects to 2)', output: 'true', explain: 'Fast pointer laps slow pointer.' }],
        hints: ['Advance slow by 1 step and fast by 2 steps.'],
        approach: 'If fast reaches null, no cycle. If slow == fast at any step, a cycle exists.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False`,
          java: `class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
          cpp: `bool hasCycle(ListNode *head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`
        }
      },
      {
        id: 'll-3', title: 'LRU Cache', difficulty: 'Medium', pattern: 'HashMap + Doubly LL',
        companies: ['Amazon', 'Microsoft', 'Flipkart', 'Google'], time: '40m',
        statement: 'Design an LRU (Least Recently Used) cache supporting get(key) and put(key, value) both in O(1) average time.',
        constraints: ['1 ≤ capacity ≤ 3000'],
        examples: [{ input: 'cap=2: put(1,1), put(2,2), get(1), put(3,3), get(2)', output: '1, -1', explain: 'Key 2 was least recently used and evicted.' }],
        hints: ['Combine a HashMap (key → node) with a Doubly Linked List ordered by recency.'],
        approach: 'Keep dummy head (LRU) and tail (MRU). On get/put, move node to MRU. On overflow, evict head.next and remove from map.',
        tc: 'O(1)', sc: 'O(capacity)',
        code: {
          python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = OrderedDict()
    def get(self, key: int) -> int:
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    def put(self, key: int, value: int) -> None:
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)`,
          java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    public LRUCache(int capacity) {
        super(capacity, 0.75f, true);
        this.cap = capacity;
    }
    public int get(int key) { return super.getOrDefault(key, -1); }
    public void put(int key, int value) { super.put(key, value); }
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > cap;
    }
}`,
          cpp: `class LRUCache {
    int cap;
    list<pair<int,int>> dll;
    unordered_map<int, list<pair<int,int>>::iterator> mp;
public:
    LRUCache(int capacity): cap(capacity) {}
    int get(int key) {
        if (!mp.count(key)) return -1;
        dll.splice(dll.begin(), dll, mp[key]);
        return mp[key]->second;
    }
    void put(int key, int val) {
        if (mp.count(key)) { mp[key]->second = val; dll.splice(dll.begin(), dll, mp[key]); return; }
        if (dll.size() == cap) { mp.erase(dll.back().first); dll.pop_back(); }
        dll.emplace_front(key, val);
        mp[key] = dll.begin();
    }
};`
        }
      }
    ]
  },
  {
    id: 'stack-queue',
    title: 'Stack & Queue',
    desc: 'Balanced brackets, monotonic stacks, histograms & sliding window maximum.',
    problems: [
      {
        id: 'sq-1', title: 'Valid Parentheses', difficulty: 'Easy', pattern: 'Stack',
        companies: ['Amazon', 'TCS', 'Accenture', 'Capgemini'], time: '10m',
        statement: 'Given a string containing (), {}, [], determine if every opening bracket is closed by the same type in the correct order.',
        constraints: ['1 ≤ s.length ≤ 10⁴'],
        examples: [{ input: 's = "({[]})"', output: 'true', explain: 'Properly nested brackets.' }],
        hints: ['Push opening brackets; on closing, verify top matches.'],
        approach: 'Use a stack and matching map. Return true iff no mismatch occurs and stack is empty at the end.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def isValid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    st = []
    for ch in s:
        if ch in pairs:
            if not st or st.pop() != pairs[ch]: return False
        else:
            st.append(ch)
    return not st`,
          java: `class Solution {
    public boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(')');
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }
}`,
          cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '[') st.push(']');
        else if (c == '{') st.push('}');
        else { if (st.empty() || st.top() != c) return false; st.pop(); }
    }
    return st.empty();
}`
        }
      },
      {
        id: 'sq-2', title: 'Daily Temperatures (Next Greater)', difficulty: 'Medium', pattern: 'Monotonic Stack',
        companies: ['Amazon', 'Microsoft', 'Atlassian'], time: '20m',
        statement: 'For each day’s temperature, compute how many days you must wait until a warmer temperature (0 if none).',
        constraints: ['1 ≤ temperatures.length ≤ 10⁵'],
        examples: [{ input: '[73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]', explain: 'Pop colder days whenever a warmer day arrives.' }],
        hints: ['Store indices in a monotonically decreasing stack.'],
        approach: 'Iterate i from 0..n-1. While stack top has lower temperature than t[i], pop idx and set res[idx] = i - idx.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def dailyTemperatures(t):
    res = [0] * len(t)
    st = []
    for i, temp in enumerate(t):
        while st and t[st[-1]] < temp:
            idx = st.pop()
            res[idx] = i - idx
        st.append(i)
    return res`,
          java: `class Solution {
    public int[] dailyTemperatures(int[] t) {
        int[] res = new int[t.length];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < t.length; i++) {
            while (!st.isEmpty() && t[st.peek()] < t[i]) {
                int idx = st.pop();
                res[idx] = i - idx;
            }
            st.push(i);
        }
        return res;
    }
}`,
          cpp: `vector<int> dailyTemperatures(vector<int>& t) {
    vector<int> res(t.size(), 0);
    stack<int> st;
    for (int i = 0; i < t.size(); i++) {
        while (!st.empty() && t[st.top()] < t[i]) {
            res[st.top()] = i - st.top();
            st.pop();
        }
        st.push(i);
    }
    return res;
}`
        }
      },
      {
        id: 'sq-3', title: 'Largest Rectangle in Histogram', difficulty: 'Hard', pattern: 'Monotonic Stack',
        companies: ['Google', 'Amazon', 'Flipkart'], time: '35m',
        statement: 'Given bar heights of a histogram (width 1 each), return the area of the largest rectangle.',
        constraints: ['1 ≤ heights.length ≤ 10⁵'],
        examples: [{ input: 'heights = [2,1,5,6,2,3]', output: '10', explain: 'Bars 5 and 6 form width 2 × height 5 = 10.' }],
        hints: ['Use an increasing monotonic stack storing bar indices; append sentinel 0 at the end.'],
        approach: 'When current height drops below stack top, pop height h; width spans between new stack top and i.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `def largestRectangleArea(heights):
    st, best = [], 0
    for i, h in enumerate(heights + [0]):
        while st and heights[st[-1]] > h:
            height = heights[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,
          java: `class Solution {
    public int largestRectangleArea(int[] h) {
        Deque<Integer> st = new ArrayDeque<>();
        int best = 0, n = h.length;
        for (int i = 0; i <= n; i++) {
            int cur = (i == n) ? 0 : h[i];
            while (!st.isEmpty() && h[st.peek()] > cur) {
                int ht = h[st.pop()];
                int w = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, ht * w);
            }
            st.push(i);
        }
        return best;
    }
}`,
          cpp: `int largestRectangleArea(vector<int>& h) {
    stack<int> st;
    int best = 0, n = h.size();
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.top()] > cur) {
            int ht = h[st.top()]; st.pop();
            int w = st.empty() ? i : i - st.top() - 1;
            best = max(best, ht * w);
        }
        st.push(i);
    }
    return best;
}`
        }
      }
    ]
  },
  {
    id: 'recursion',
    title: 'Recursion & Backtracking',
    desc: 'Subsets, permutations, combinations, and constraint satisfaction (N-Queens).',
    problems: [
      {
        id: 'rec-1', title: 'Subsets (Power Set)', difficulty: 'Medium', pattern: 'Backtracking',
        companies: ['Amazon', 'Microsoft', 'Infosys'], time: '15m',
        statement: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
        constraints: ['1 ≤ nums.length ≤ 10'],
        examples: [{ input: 'nums = [1, 2, 3]', output: '[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]', explain: '2³ = 8 subsets.' }],
        hints: ['At each element index, choose to either include or skip it.'],
        approach: 'DFS backtracking appending a snapshot of current path at every node, then iterating choices from start..n-1.',
        tc: 'O(n · 2ⁿ)', sc: 'O(n)',
        code: {
          python: `def subsets(nums):
    res, path = [], []
    def dfs(start):
        res.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
    dfs(0)
    return res`,
          java: `class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(0, nums, new ArrayList<>(), res);
        return res;
    }
    void dfs(int start, int[] nums, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            dfs(i + 1, nums, path, res);
            path.remove(path.size() - 1);
        }
    }
}`,
          cpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < nums.size(); i++) {
        path.push_back(nums[i]);
        dfs(i + 1, nums, path, res);
        path.pop_back();
    }
}`
        }
      },
      {
        id: 'rec-2', title: 'Combination Sum', difficulty: 'Medium', pattern: 'Backtracking',
        companies: ['Google', 'Amazon', 'Flipkart'], time: '25m',
        statement: 'Return all unique combinations of candidates summing to target where each candidate may be reused unlimited times.',
        constraints: ['1 ≤ candidates.length ≤ 30', '1 ≤ target ≤ 40'],
        examples: [{ input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explain: '2 can be reused.' }],
        hints: ['Recurse with index i (not i+1) to allow reuse, and prune when remaining < 0.'],
        approach: 'Sort candidates to prune early. At each step pick candidates[i] keeping start index at i.',
        tc: 'O(2^(target/min))', sc: 'O(target/min)',
        code: {
          python: `def combinationSum(cands, target):
    res, path = [], []
    def dfs(i, rem):
        if rem == 0: res.append(path[:]); return
        if rem < 0 or i == len(cands): return
        path.append(cands[i])
        dfs(i, rem - cands[i])
        path.pop()
        dfs(i + 1, rem)
    dfs(0, target)
    return res`,
          java: `class Solution {
    public List<List<Integer>> combinationSum(int[] c, int t) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(0, c, t, new ArrayList<>(), res);
        return res;
    }
    void dfs(int i, int[] c, int rem, List<Integer> p, List<List<Integer>> res) {
        if (rem == 0) { res.add(new ArrayList<>(p)); return; }
        if (rem < 0 || i == c.length) return;
        p.add(c[i]); dfs(i, c, rem - c[i], p, res); p.remove(p.size() - 1);
        dfs(i + 1, c, rem, p, res);
    }
}`,
          cpp: `void dfs(int i, vector<int>& c, int rem, vector<int>& p, vector<vector<int>>& res) {
    if (rem == 0) { res.push_back(p); return; }
    if (rem < 0 || i == c.size()) return;
    p.push_back(c[i]); dfs(i, c, rem - c[i], p, res); p.pop_back();
    dfs(i + 1, c, rem, p, res);
}`
        }
      }
    ]
  },
  {
    id: 'trees',
    title: 'Binary Trees',
    desc: 'Traversals, height/diameter, level-order BFS, LCA & path sums.',
    problems: [
      {
        id: 'tr-1', title: 'Level Order Traversal (BFS)', difficulty: 'Medium', pattern: 'BFS Queue',
        companies: ['Amazon', 'Microsoft', 'TCS', 'Capgemini'], time: '15m',
        statement: 'Return the level order traversal of a binary tree’s node values from left to right, level by level.',
        constraints: ['0 ≤ nodes ≤ 2000'],
        examples: [{ input: '[3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', explain: 'Group nodes by queue size snapshot per level.' }],
        hints: ['At the start of each while iteration, capture size = len(queue).'],
        approach: 'Push root into queue. Each level loop processes exactly `len(q)` nodes, collecting their values and enqueuing children.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `from collections import deque
def levelOrder(root):
    if not root: return []
    q, res = deque([root]), []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
          java: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> lvl = new ArrayList<>();
            for (int i = 0; i < sz; i++) {
                TreeNode n = q.poll();
                lvl.add(n.val);
                if (n.left != null) q.add(n.left);
                if (n.right != null) q.add(n.right);
            }
            res.add(lvl);
        }
        return res;
    }
}`,
          cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    queue<TreeNode*> q; q.push(root);
    vector<vector<int>> res;
    while (!q.empty()) {
        int sz = q.size();
        vector<int> lvl;
        while (sz--) {
            auto* n = q.front(); q.pop();
            lvl.push_back(n->val);
            if (n->left) q.push(n->left);
            if (n->right) q.push(n->right);
        }
        res.push_back(lvl);
    }
    return res;
}`
        }
      },
      {
        id: 'tr-2', title: 'Lowest Common Ancestor of Binary Tree', difficulty: 'Medium', pattern: 'Post-order DFS',
        companies: ['Amazon', 'Google', 'Microsoft'], time: '20m',
        statement: 'Given a binary tree and two nodes p and q, return their lowest common ancestor (LCA).',
        constraints: ['2 ≤ nodes ≤ 10⁵'],
        examples: [{ input: 'root=[3,5,1,6,2,0,8], p=5, q=1', output: '3', explain: '3 is the deepest node containing both.' }],
        hints: ['If root is null, p, or q, return root immediately.', 'If both left and right calls return non-null, current root is the LCA.'],
        approach: 'Post-order recursion returns found node upward. When both subtrees yield non-null, root splits p and q.',
        tc: 'O(n)', sc: 'O(h)',
        code: {
          python: `def lowestCommonAncestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    return root if (left and right) else (left or right)`,
          java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode l = lowestCommonAncestor(root.left, p, q);
        TreeNode r = lowestCommonAncestor(root.right, p, q);
        if (l != null && r != null) return root;
        return l != null ? l : r;
    }
}`,
          cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    auto* l = lowestCommonAncestor(root->left, p, q);
    auto* r = lowestCommonAncestor(root->right, p, q);
    return (l && r) ? root : (l ? l : r);
}`
        }
      },
      {
        id: 'tr-3', title: 'Diameter of Binary Tree', difficulty: 'Easy', pattern: 'Height DFS',
        companies: ['Amazon', 'Microsoft', 'Flipkart'], time: '15m',
        statement: 'Return the length (in edges) of the longest path between any two nodes in a binary tree.',
        constraints: ['1 ≤ nodes ≤ 10⁴'],
        examples: [{ input: '[1,2,3,4,5]', output: '3', explain: 'Path [4,2,1,3] has 3 edges.' }],
        hints: ['At each node, candidate diameter = leftHeight + rightHeight.'],
        approach: 'Compute height recursively while updating a global best with leftHeight + rightHeight at every node.',
        tc: 'O(n)', sc: 'O(h)',
        code: {
          python: `def diameterOfBinaryTree(root):
    best = 0
    def height(node):
        nonlocal best
        if not node: return 0
        l, r = height(node.left), height(node.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    height(root)
    return best`,
          java: `class Solution {
    int best = 0;
    public int diameterOfBinaryTree(TreeNode root) {
        height(root);
        return best;
    }
    int height(TreeNode n) {
        if (n == null) return 0;
        int l = height(n.left), r = height(n.right);
        best = Math.max(best, l + r);
        return 1 + Math.max(l, r);
    }
}`,
          cpp: `int best = 0;
int height(TreeNode* n) {
    if (!n) return 0;
    int l = height(n->left), r = height(n->right);
    best = max(best, l + r);
    return 1 + max(l, r);
}`
        }
      }
    ]
  },
  {
    id: 'bst',
    title: 'Binary Search Trees (BST)',
    desc: 'Validation bounds, kth smallest inorder, and BST LCA.',
    problems: [
      {
        id: 'bst-1', title: 'Validate Binary Search Tree', difficulty: 'Medium', pattern: 'Range Bounds',
        companies: ['Microsoft', 'Amazon', 'Google'], time: '15m',
        statement: 'Determine if a binary tree is a valid BST (strictly smaller left subtree, strictly greater right subtree).',
        constraints: ['1 ≤ nodes ≤ 10⁴'],
        examples: [{ input: '[5,1,4,null,null,3,6]', output: 'false', explain: '4 is in right subtree of 5.' }],
        hints: ['Checking only parent-child fails! Pass (low, high) bounds down recursively.'],
        approach: 'Verify low < node.val < high, recursing left with (low, val) and right with (val, high).',
        tc: 'O(n)', sc: 'O(h)',
        code: {
          python: `def isValidBST(root, lo=float('-inf'), hi=float('inf')):
    if not root: return True
    if not (lo < root.val < hi): return False
    return isValidBST(root.left, lo, root.val) and isValidBST(root.right, root.val, hi)`,
          java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    boolean check(TreeNode n, long lo, long hi) {
        if (n == null) return true;
        if (n.val <= lo || n.val >= hi) return false;
        return check(n.left, lo, n.val) && check(n.right, n.val, hi);
    }
}`,
          cpp: `bool check(TreeNode* n, long lo, long hi) {
    if (!n) return true;
    if (n->val <= lo || n->val >= hi) return false;
    return check(n->left, lo, n->val) && check(n->right, n->val, hi);
}`
        }
      },
      {
        id: 'bst-2', title: 'Kth Smallest Element in a BST', difficulty: 'Medium', pattern: 'Inorder Traversal',
        companies: ['Amazon', 'Microsoft', 'Infosys'], time: '15m',
        statement: 'Return the kth smallest (1-indexed) value in a BST.',
        constraints: ['1 ≤ k ≤ n ≤ 10⁴'],
        examples: [{ input: 'root=[3,1,4,null,2], k=1', output: '1', explain: 'Inorder yields [1,2,3,4].' }],
        hints: ['Iterative inorder traversal stops immediately at the kth pop.'],
        approach: 'Use a stack to simulate inorder traversal; decrement k on each visited node and return when k == 0.',
        tc: 'O(h + k)', sc: 'O(h)',
        code: {
          python: `def kthSmallest(root, k):
    st, curr = [], root
    while st or curr:
        while curr:
            st.append(curr)
            curr = curr.left
        curr = st.pop()
        k -= 1
        if k == 0: return curr.val
        curr = curr.right`,
          java: `class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode curr = root;
        while (curr != null || !st.isEmpty()) {
            while (curr != null) { st.push(curr); curr = curr.left; }
            curr = st.pop();
            if (--k == 0) return curr.val;
            curr = curr.right;
        }
        return -1;
    }
}`,
          cpp: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    while (root || !st.empty()) {
        while (root) { st.push(root); root = root->left; }
        root = st.top(); st.pop();
        if (--k == 0) return root->val;
        root = root->right;
    }
    return -1;
}`
        }
      }
    ]
  },
  {
    id: 'heaps',
    title: 'Heaps & Priority Queue',
    desc: 'Top-K elements, merging sorted lists, and running medians.',
    problems: [
      {
        id: 'hp-1', title: 'Kth Largest Element in an Array', difficulty: 'Medium', pattern: 'Min-Heap of Size K',
        companies: ['Amazon', 'Flipkart', 'Atlassian', 'Google'], time: '15m',
        statement: 'Return the kth largest element in an unsorted array without sorting the whole array.',
        constraints: ['1 ≤ k ≤ nums.length ≤ 10⁵'],
        examples: [{ input: 'nums = [3,2,1,5,6,4], k = 2', output: '5', explain: 'Sorted descending: [6,5,4,3,2,1].' }],
        hints: ['Maintain a min-heap of size k; the root is the kth largest!'],
        approach: 'Push each number onto a min-heap; pop whenever size exceeds k. Return heap top.',
        tc: 'O(n log k)', sc: 'O(k)',
        code: {
          python: `import heapq
def findKthLargest(nums, k):
    pq = []
    for x in nums:
        heapq.heappush(pq, x)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq[0]`,
          java: `class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
          cpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
        pq.push(x);
        if (pq.size() > k) pq.pop();
    }
    return pq.top();
}`
        }
      },
      {
        id: 'hp-2', title: 'Top K Frequent Elements', difficulty: 'Medium', pattern: 'Bucket Sort / Heap',
        companies: ['Amazon', 'Google', 'Atlassian'], time: '20m',
        statement: 'Given an integer array nums and an integer k, return the k most frequent elements.',
        constraints: ['1 ≤ nums.length ≤ 10⁵'],
        examples: [{ input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]', explain: '1 appears 3 times, 2 appears 2 times.' }],
        hints: ['Bucket sort by frequency achieves linear O(n) time!'],
        approach: 'Count frequencies in a hash map, place each number into bucket[freq], and scan buckets from n down to 1 until k items collected.',
        tc: 'O(n)', sc: 'O(n)',
        code: {
          python: `from collections import Counter
def topKFrequent(nums, k):
    freq = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for num, cnt in freq.items():
        buckets[cnt].append(num)
    res = []
    for i in range(len(buckets) - 1, 0, -1):
        res.extend(buckets[i])
        if len(res) >= k: return res[:k]
    return res`,
          java: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);
        PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> freq.get(a) - freq.get(b));
        for (int key : freq.keySet()) {
            pq.offer(key);
            if (pq.size() > k) pq.poll();
        }
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = pq.poll();
        return res;
    }
}`,
          cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;
    vector<vector<int>> buckets(nums.size() + 1);
    for (auto& [num, c] : freq) buckets[c].push_back(num);
    vector<int> res;
    for (int i = nums.size(); i > 0 && res.size() < k; i--)
        for (int num : buckets[i]) { res.push_back(num); if (res.size() == k) break; }
    return res;
}`
        }
      }
    ]
  },
  {
    id: 'greedy',
    title: 'Greedy Algorithms',
    desc: 'Interval scheduling, jump games, greedy exchange proofs.',
    problems: [
      {
        id: 'gd-1', title: 'Jump Game', difficulty: 'Medium', pattern: 'Farthest Reach',
        companies: ['Amazon', 'Infosys', 'Flipkart'], time: '15m',
        statement: 'Each element nums[i] is your max jump length from index i. Return true if you can reach the last index.',
        constraints: ['1 ≤ nums.length ≤ 10⁴'],
        examples: [{ input: 'nums = [2,3,1,1,4]', output: 'true', explain: 'Jump 0→1→4.' }],
        hints: ['Track the farthest reachable index `reach`. If i > reach, you are stuck.'],
        approach: 'Scan left to right updating reach = max(reach, i + nums[i]). Return false if i ever exceeds reach.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def canJump(nums):
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach: return False
        reach = max(reach, i + jump)
    return True`,
          java: `class Solution {
    public boolean canJump(int[] nums) {
        int reach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > reach) return false;
            reach = Math.max(reach, i + nums[i]);
        }
        return true;
    }
}`,
          cpp: `bool canJump(vector<int>& nums) {
    int reach = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (i > reach) return false;
        reach = max(reach, i + nums[i]);
    }
    return true;
}`
        }
      },
      {
        id: 'gd-2', title: 'Activity Selection / Non-Overlapping Intervals', difficulty: 'Medium', pattern: 'Sort by End Time',
        companies: ['Infosys', 'Flipkart', 'Amazon'], time: '20m',
        statement: 'Given intervals, return the minimum number of intervals to remove so the remaining intervals do not overlap.',
        constraints: ['1 ≤ intervals.length ≤ 10⁵'],
        examples: [{ input: '[[1,2],[2,3],[3,4],[1,3]]', output: '1', explain: 'Remove [1,3].' }],
        hints: ['Always greedily keep the interval that finishes EARLIEST to leave maximum room.'],
        approach: 'Sort by end time. Keep previous end; if next start < prevEnd increment removals, else update prevEnd = next end.',
        tc: 'O(n log n)', sc: 'O(1)',
        code: {
          python: `def eraseOverlapIntervals(intervals):
    intervals.sort(key=lambda x: x[1])
    prev_end, removed = float('-inf'), 0
    for s, e in intervals:
        if s < prev_end:
            removed += 1
        else:
            prev_end = e
    return removed`,
          java: `class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int prevEnd = Integer.MIN_VALUE, removed = 0;
        for (int[] iv : intervals) {
            if (iv[0] < prevEnd) removed++;
            else prevEnd = iv[1];
        }
        return removed;
    }
}`,
          cpp: `int eraseOverlapIntervals(vector<vector<int>>& ivs) {
    sort(ivs.begin(), ivs.end(), [](auto& a, auto& b){ return a[1] < b[1]; });
    int prevEnd = INT_MIN, removed = 0;
    for (auto& iv : ivs) {
        if (iv[0] < prevEnd) removed++;
        else prevEnd = iv[1];
    }
    return removed;
}`
        }
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs',
    desc: 'BFS/DFS grids, cycle detection, topological sort & Dijkstra shortest path.',
    problems: [
      {
        id: 'gr-1', title: 'Number of Islands', difficulty: 'Medium', pattern: 'Grid DFS / BFS',
        companies: ['Amazon', 'Google', 'Microsoft', 'Flipkart'], time: '20m',
        statement: 'Given a 2D grid of "1" (land) and "0" (water), count the number of connected islands (4-directional).',
        constraints: ['1 ≤ m, n ≤ 300'],
        examples: [{ input: '3x4 grid with 2 land clusters', output: '2', explain: 'Flood-fill each unvisited "1".' }],
        hints: ['Whenever you hit "1", increment count and sink the entire island to "0".'],
        approach: 'Double loop over grid; on "1" increment count and run DFS/BFS marking connected land visited.',
        tc: 'O(m · n)', sc: 'O(m · n)',
        code: {
          python: `def numIslands(grid):
    m, n = len(grid), len(grid[0])
    def dfs(r, c):
        if r < 0 or r >= m or c < 0 or c >= n or grid[r][c] != '1': return
        grid[r][c] = '0'
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            dfs(r + dr, c + dc)
    ans = 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == '1':
                ans += 1
                dfs(r, c)
    return ans`,
          java: `class Solution {
    public int numIslands(char[][] g) {
        int m = g.length, n = g[0].length, ans = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (g[r][c] == '1') { ans++; dfs(g, r, c); }
        return ans;
    }
    void dfs(char[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);
    }
}`,
          cpp: `void dfs(vector<vector<char>>& g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.size() || c >= g[0].size() || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);
}`
        }
      },
      {
        id: 'gr-2', title: 'Course Schedule (Topological Sort)', difficulty: 'Medium', pattern: 'Kahn’s BFS',
        companies: ['Google', 'Amazon', 'Microsoft', 'Infosys'], time: '25m',
        statement: 'Given numCourses and prerequisite pairs [a, b] (take b before a), return true if it is possible to finish all courses.',
        constraints: ['1 ≤ numCourses ≤ 2000'],
        examples: [{ input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explain: 'Cycle detected.' }],
        hints: ['A directed graph has a valid ordering iff it has NO cycle.', 'Use Kahn’s algorithm with in-degree queue.'],
        approach: 'Build adjacency list & indegree array. Push all 0-indegree nodes into queue. Pop, decrement neighbors, count popped nodes == numCourses.',
        tc: 'O(V + E)', sc: 'O(V + E)',
        code: {
          python: `from collections import deque
def canFinish(n, prereqs):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for a, b in prereqs:
        adj[b].append(a)
        indeg[a] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    done = 0
    while q:
        u = q.popleft()
        done += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return done == n`,
          java: `class Solution {
    public boolean canFinish(int n, int[][] prereqs) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : prereqs) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int done = 0;
        while (!q.isEmpty()) {
            int u = q.poll(); done++;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
        }
        return done == n;
    }
}`,
          cpp: `bool canFinish(int n, vector<vector<int>>& prereqs) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0);
    for (auto& p : prereqs) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }
    queue<int> q;
    for (int i = 0; i < n; i++) if (!indeg[i]) q.push(i);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop(); done++;
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return done == n;
}`
        }
      },
      {
        id: 'gr-3', title: 'Rotting Oranges (Multi-Source BFS)', difficulty: 'Medium', pattern: 'Multi-Source BFS',
        companies: ['Amazon', 'Flipkart', 'Microsoft'], time: '25m',
        statement: 'Each minute, every rotten orange (2) infects adjacent fresh oranges (1). Return minimum minutes until none are fresh, or -1 if impossible.',
        constraints: ['1 ≤ m, n ≤ 10'],
        examples: [{ input: '[[2,1,1],[1,1,0],[0,1,1]]', output: '4', explain: 'BFS waves spread simultaneously.' }],
        hints: ['Push ALL initially rotten oranges into the queue at minute 0.'],
        approach: 'Count fresh oranges and enqueue all rotten ones. Process level by level incrementing minutes when at least one orange rots.',
        tc: 'O(m · n)', sc: 'O(m · n)',
        code: {
          python: `from collections import deque
def orangesRotting(grid):
    m, n = len(grid), len(grid[0])
    q, fresh = deque(), 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    mins = 0
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
    return mins if fresh == 0 else -1`,
          java: `class Solution {
    public int orangesRotting(int[][] g) {
        int m = g.length, n = g[0].length, fresh = 0, mins = 0;
        Queue<int[]> q = new LinkedList<>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) {
                if (g[r][c] == 2) q.add(new int[]{r, c});
                else if (g[r][c] == 1) fresh++;
            }
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty() && fresh > 0) {
            mins++;
            for (int sz = q.size(); sz > 0; sz--) {
                int[] p = q.poll();
                for (int[] d : dirs) {
                    int nr = p[0] + d[0], nc = p[1] + d[1];
                    if (nr>=0 && nc>=0 && nr<m && nc<n && g[nr][nc]==1) {
                        g[nr][nc] = 2; fresh--; q.add(new int[]{nr, nc});
                    }
                }
            }
        }
        return fresh == 0 ? mins : -1;
    }
}`,
          cpp: `int orangesRotting(vector<vector<int>>& g) {
    int m = g.size(), n = g[0].size(), fresh = 0, mins = 0;
    queue<pair<int,int>> q;
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            if (g[r][c] == 2) q.push({r, c});
            else if (g[r][c] == 1) fresh++;
        }
    int dr[] = {1,-1,0,0}, dc[] = {0,0,1,-1};
    while (!q.empty() && fresh > 0) {
        mins++;
        for (int sz = q.size(); sz > 0; sz--) {
            auto [r, c] = q.front(); q.pop();
            for (int k = 0; k < 4; k++) {
                int nr = r+dr[k], nc = c+dc[k];
                if (nr>=0 && nc>=0 && nr<m && nc<n && g[nr][nc]==1) {
                    g[nr][nc] = 2; fresh--; q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`
        }
      }
    ]
  },
  {
    id: 'dp',
    title: 'Dynamic Programming',
    desc: '1D DP, knapsack, coin change, LCS, and LIS high-yield interview staples.',
    problems: [
      {
        id: 'dp-1', title: 'Climbing Stairs', difficulty: 'Easy', pattern: '1D DP',
        companies: ['TCS', 'Infosys', 'Amazon', 'Accenture'], time: '10m',
        statement: 'You can climb 1 or 2 steps at a time. In how many distinct ways can you reach step n?',
        constraints: ['1 ≤ n ≤ 45'],
        examples: [{ input: 'n = 3', output: '3', explain: '1+1+1, 1+2, 2+1.' }],
        hints: ['ways(n) = ways(n-1) + ways(n-2) — classic Fibonacci recurrence!'],
        approach: 'Keep only the last two values a and b for O(1) space.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def climbStairs(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b`,
          java: `class Solution {
    public int climbStairs(int n) {
        int a = 1, b = 1;
        for (int i = 1; i < n; i++) { int c = a + b; a = b; b = c; }
        return b;
    }
}`,
          cpp: `int climbStairs(int n) {
    int a = 1, b = 1;
    for (int i = 1; i < n; i++) { int c = a + b; a = b; b = c; }
    return b;
}`
        }
      },
      {
        id: 'dp-2', title: 'Coin Change (Minimum Coins)', difficulty: 'Medium', pattern: 'Unbounded Knapsack',
        companies: ['Amazon', 'Google', 'Flipkart', 'Infosys'], time: '25m',
        statement: 'Given coin denominations and an integer amount, return the fewest number of coins needed to make that amount, or -1 if impossible.',
        constraints: ['1 ≤ coins.length ≤ 12', '0 ≤ amount ≤ 10⁴'],
        examples: [{ input: 'coins = [1, 2, 5], amount = 11', output: '3', explain: '11 = 5 + 5 + 1.' }],
        hints: ['Greedy fails (e.g., [1, 3, 4] for 6)! Use bottom-up DP.', 'dp[a] = min(dp[a], 1 + dp[a - coin]).'],
        approach: 'Initialize dp[0..amount] to infinity with dp[0] = 0. Iterate a from 1..amount relaxing with every coin ≤ a.',
        tc: 'O(amount · coins)', sc: 'O(amount)',
        code: {
          python: `def coinChange(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] <= amount else -1`,
          java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
          cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
    return dp[amount] > amount ? -1 : dp[amount];
}`
        }
      },
      {
        id: 'dp-3', title: 'Longest Common Subsequence (LCS)', difficulty: 'Medium', pattern: '2D String DP',
        companies: ['Amazon', 'Microsoft', 'TCS', 'Google'], time: '25m',
        statement: 'Given two strings text1 and text2, return the length of their longest common subsequence.',
        constraints: ['1 ≤ len ≤ 1000'],
        examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: '3', explain: '"ace" is the LCS.' }],
        hints: ['If chars match: 1 + dp[i-1][j-1]. Else: max(dp[i-1][j], dp[i][j-1]).'],
        approach: 'Fill an (m+1) × (n+1) DP table bottom-up comparing characters of both strings.',
        tc: 'O(m · n)', sc: 'O(m · n)',
        code: {
          python: `def longestCommonSubsequence(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
          java: `class Solution {
    public int longestCommonSubsequence(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = (a.charAt(i-1) == b.charAt(j-1))
                    ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
        return dp[m][n];
    }
}`,
          cpp: `int longestCommonSubsequence(string a, string b) {
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (a[i-1] == b[j-1])
                ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`
        }
      },
      {
        id: 'dp-4', title: 'Longest Increasing Subsequence (LIS)', difficulty: 'Medium', pattern: 'Patience Sorting BS',
        companies: ['Google', 'Infosys', 'Amazon'], time: '30m',
        statement: 'Return the length of the longest strictly increasing subsequence in an integer array nums.',
        constraints: ['1 ≤ nums.length ≤ 2500'],
        examples: [{ input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explain: '[2,3,7,101] has length 4.' }],
        hints: ['Maintain a sorted list `tails` and replace the first element ≥ x using binary search.'],
        approach: 'Using bisect_left on `tails` achieves optimal O(n log n) time.',
        tc: 'O(n log n)', sc: 'O(n)',
        code: {
          python: `from bisect import bisect_left
def lengthOfLIS(nums):
    tails = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails): tails.append(x)
        else: tails[idx] = x
    return len(tails)`,
          java: `class Solution {
    public int lengthOfLIS(int[] nums) {
        List<Integer> tails = new ArrayList<>();
        for (int x : nums) {
            int i = Collections.binarySearch(tails, x);
            if (i < 0) i = -(i + 1);
            if (i == tails.size()) tails.add(x);
            else tails.set(i, x);
        }
        return tails.size();
    }
}`,
          cpp: `int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`
        }
      }
    ]
  },
  {
    id: 'tries-bits',
    title: 'Tries & Bit Manipulation',
    desc: 'Prefix trees, XOR cancellation tricks, and bit counting.',
    problems: [
      {
        id: 'tb-1', title: 'Single Number (XOR Trick)', difficulty: 'Easy', pattern: 'Bitwise XOR',
        companies: ['TCS', 'Wipro', 'Amazon', 'Accenture'], time: '10m',
        statement: 'Every element in nums appears twice except for one. Find that single element in O(n) time and O(1) space.',
        constraints: ['1 ≤ nums.length ≤ 3×10⁴'],
        examples: [{ input: 'nums = [4, 1, 2, 1, 2]', output: '4', explain: 'a ^ a = 0 and a ^ 0 = a.' }],
        hints: ['XOR cancels duplicate pairs regardless of order.'],
        approach: 'Initialize ans = 0 and XOR every element into ans.',
        tc: 'O(n)', sc: 'O(1)',
        code: {
          python: `def singleNumber(nums):
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
          java: `class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) ans ^= x;
        return ans;
    }
}`,
          cpp: `int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`
        }
      },
      {
        id: 'tb-2', title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', pattern: 'Trie Design',
        companies: ['Google', 'Atlassian', 'Microsoft'], time: '25m',
        statement: 'Implement a Trie with insert(word), search(word), and startsWith(prefix) operations.',
        constraints: ['Lowercase English letters only'],
        examples: [{ input: 'insert("apple"), search("app"), startsWith("app")', output: 'false, true', explain: '"app" is a prefix, not a complete word yet.' }],
        hints: ['Each Trie node holds a children map and an `isEnd` boolean flag.'],
        approach: 'Walk character-by-character creating nodes on insert and checking existence on search / startsWith.',
        tc: 'O(L) per op', sc: 'O(total chars)',
        code: {
          python: `class Trie:
    def __init__(self):
        self.root = {}
    def insert(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node.setdefault(c, {})
        node['#'] = True
    def search(self, word: str) -> bool:
        node = self.root
        for c in word:
            if c not in node: return False
            node = node[c]
        return '#' in node
    def startsWith(self, prefix: str) -> bool:
        node = self.root
        for c in prefix:
            if c not in node: return False
            node = node[c]
        return True`,
          java: `class Trie {
    static class Node { Node[] c = new Node[26]; boolean end; }
    private final Node root = new Node();
    public void insert(String w) {
        Node n = root;
        for (char ch : w.toCharArray()) {
            int i = ch - 'a';
            if (n.c[i] == null) n.c[i] = new Node();
            n = n.c[i];
        }
        n.end = true;
    }
    public boolean search(String w) {
        Node n = find(w);
        return n != null && n.end;
    }
    public boolean startsWith(String p) { return find(p) != null; }
    private Node find(String s) {
        Node n = root;
        for (char ch : s.toCharArray()) {
            n = n.c[ch - 'a'];
            if (n == null) return null;
        }
        return n;
    }
}`,
          cpp: `struct TrieNode { TrieNode* c[26]{}; bool end = false; };
class Trie {
    TrieNode* root = new TrieNode();
    TrieNode* find(const string& s) {
        auto* n = root;
        for (char ch : s) { n = n->c[ch-'a']; if (!n) return nullptr; }
        return n;
    }
public:
    void insert(string w) {
        auto* n = root;
        for (char ch : w) { if (!n->c[ch-'a']) n->c[ch-'a'] = new TrieNode(); n = n->c[ch-'a']; }
        n->end = true;
    }
    bool search(string w) { auto* n = find(w); return n && n->end; }
    bool startsWith(string p) { return find(p) != nullptr; }
};`
        }
      }
    ]
  }
];
