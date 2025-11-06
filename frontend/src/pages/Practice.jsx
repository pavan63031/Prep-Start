import React from "react";

// --- SVG Icons (replaces react-icons) ---

// Icon for Chevron Down
const IconChevronDown = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
  </svg>
);

// Icon for Chevron Up
const IconChevronUp = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708l6-6z"/>
  </svg>
);

// Icon for Search
const IconSearch = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

// Icon for Radio Button (unchecked)
const IconRadioCheck = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10s10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8s8 3.589 8 8s-3.589 8-8 8z"/>
  </svg>
);

// Icon for Radio Button (checked)
const IconRadioChecked = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10s10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8s8 3.589 8 8s-3.589 8-8 8zm0-13c-2.757 0-5 2.243-5 5s2.243 5 5 5s5-2.243 5-5s-2.243-5-5-5z"/>
  </svg>
);

// --- Data for the DSA Sheet ---
// I've updated this to be your question list.
// You can add/edit any sections or questions here.
const getInitialData = () => {
 const sections = [
  {
    title: "Arrays & Hashing",
    questions: [
      { id: 'arr1', title: 'Contains Duplicate', link: 'https://leetcode.com/problems/contains-duplicate/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'arr2', title: 'Valid Anagram', link: 'https://leetcode.com/problems/valid-anagram/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'arr3', title: 'Two Sum', link: 'https://leetcode.com/problems/two-sum/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'arr4', title: 'Group Anagrams', link: 'https://leetcode.com/problems/group-anagrams/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'arr5', title: 'Top K Frequent Elements', link: 'https://leetcode.com/problems/top-k-frequent-elements/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'arr6', title: 'Product of Array Except Self', link: 'https://leetcode.com/problems/product-of-array-except-self/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'arr7', title: 'Valid Sudoku', link: 'https://leetcode.com/problems/valid-sudoku/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'arr8', title: 'Longest Consecutive Sequence', link: 'https://leetcode.com/problems/longest-consecutive-sequence/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'arr9', title: 'Maximum Subarray', link: 'https://leetcode.com/problems/maximum-subarray/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'arr10', title: 'Subarray Sum Equals K', link: 'https://leetcode.com/problems/subarray-sum-equals-k/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' }
    ]
  },
  {
    title: "Two Pointers",
    questions: [
      { id: 'tp1', title: 'Valid Palindrome', link: 'https://leetcode.com/problems/valid-palindrome/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'tp2', title: 'Two Sum II', link: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'tp3', title: '3Sum', link: 'https://leetcode.com/problems/3sum/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tp4', title: 'Container With Most Water', link: 'https://leetcode.com/problems/container-with-most-water/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tp5', title: 'Trapping Rain Water', link: 'https://leetcode.com/problems/trapping-rain-water/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'tp6', title: 'Remove Nth Node From End of List', link: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' }
    ]
  },
  {
    title: "Sliding Window",
    questions: [
      { id: 'sw1', title: 'Best Time to Buy and Sell Stock', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'sw2', title: 'Longest Substring Without Repeating Characters', link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'sw3', title: 'Longest Repeating Character Replacement', link: 'https://leetcode.com/problems/longest-repeating-character-replacement/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'sw4', title: 'Permutation in String', link: 'https://leetcode.com/problems/permutation-in-string/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'sw5', title: 'Minimum Window Substring', link: 'https://leetcode.com/problems/minimum-window-substring/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'sw6', title: 'Sliding Window Maximum', link: 'https://leetcode.com/problems/sliding-window-maximum/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  },
  {
    title: "Linked List",
    questions: [
      { id: 'll1', title: 'Reverse Linked List', link: 'https://leetcode.com/problems/reverse-linked-list/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'll2', title: 'Detect Cycle in Linked List', link: 'https://leetcode.com/problems/linked-list-cycle/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'll3', title: 'Merge Two Sorted Lists', link: 'https://leetcode.com/problems/merge-two-sorted-lists/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'll4', title: 'Add Two Numbers', link: 'https://leetcode.com/problems/add-two-numbers/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'll5', title: 'Reverse Nodes in k-Group', link: 'https://leetcode.com/problems/reverse-nodes-in-k-group/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  },
  {
    title: "Stacks & Queues",
    questions: [
      { id: 'sq1', title: 'Valid Parentheses', link: 'https://leetcode.com/problems/valid-parentheses/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'sq2', title: 'Min Stack', link: 'https://leetcode.com/problems/min-stack/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'sq3', title: 'Evaluate Reverse Polish Notation', link: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'sq4', title: 'Daily Temperatures', link: 'https://leetcode.com/problems/daily-temperatures/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'sq5', title: 'Sliding Window Maximum', link: 'https://leetcode.com/problems/sliding-window-maximum/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  },
  {
    title: "Trees & Graphs",
    questions: [
      { id: 'tg1', title: 'Maximum Depth of Binary Tree', link: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'tg2', title: 'Validate Binary Search Tree', link: 'https://leetcode.com/problems/validate-binary-search-tree/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg3', title: 'Binary Tree Level Order Traversal', link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg4', title: 'Lowest Common Ancestor of BST', link: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg5', title: 'Number of Islands', link: 'https://leetcode.com/problems/number-of-islands/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg6', title: 'Course Schedule', link: 'https://leetcode.com/problems/course-schedule/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg7', title: 'Clone Graph', link: 'https://leetcode.com/problems/clone-graph/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'tg8', title: 'Word Ladder', link: 'https://leetcode.com/problems/word-ladder/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  },
  {
    title: "Dynamic Programming",
    questions: [
      { id: 'dp1', title: 'Climbing Stairs', link: 'https://leetcode.com/problems/climbing-stairs/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'dp2', title: 'House Robber', link: 'https://leetcode.com/problems/house-robber/', platform: 'LeetCode', isCompleted: false, difficulty: 'Easy' },
      { id: 'dp3', title: 'Longest Increasing Subsequence', link: 'https://leetcode.com/problems/longest-increasing-subsequence/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'dp4', title: 'Coin Change', link: 'https://leetcode.com/problems/coin-change/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'dp5', title: 'Word Break', link: 'https://leetcode.com/problems/word-break/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'dp6', title: 'Edit Distance', link: 'https://leetcode.com/problems/edit-distance/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'dp7', title: 'Regular Expression Matching', link: 'https://leetcode.com/problems/regular-expression-matching/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  },
  {
    title: "Greedy Algorithms",
    questions: [
      { id: 'gr1', title: 'Jump Game', link: 'https://leetcode.com/problems/jump-game/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'gr2', title: 'Gas Station', link: 'https://leetcode.com/problems/gas-station/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'gr3', title: 'Candy', link: 'https://leetcode.com/problems/candy/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'gr4', title: 'Partition Labels', link: 'https://leetcode.com/problems/partition-labels/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' }
    ]
  },
  {
    title: "Backtracking",
    questions: [
      { id: 'bt1', title: 'N-Queens', link: 'https://leetcode.com/problems/n-queens/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' },
      { id: 'bt2', title: 'Word Search', link: 'https://leetcode.com/problems/word-search/', platform: 'LeetCode', isCompleted: false, difficulty: 'Medium' },
      { id: 'bt3', title: 'Sudoku Solver', link: 'https://leetcode.com/problems/sudoku-solver/', platform: 'LeetCode', isCompleted: false, difficulty: 'Hard' }
    ]
  }
];

  return sections;
};

// --- Helper Functions for Styling ---
const getDifficultyClass = (level) => {
  switch (level) {
    case "Easy":
      return "bg-green-700/40 text-green-400";
    case "Medium":
      return "bg-yellow-700/40 text-yellow-400";
    case "Hard":
      return "bg-red-700/40 text-red-400";
    default:
      return "bg-gray-700/40 text-gray-400";
  }
};

const getPlatformClass = (platform) => {
  switch (platform) {
    case "LeetCode":
      return "bg-yellow-600/30 text-yellow-400 hover:bg-yellow-600/50";
    case "GFG":
      return "bg-green-600/30 text-green-400 hover:bg-green-600/50";
    case "HackerRank":
      return "bg-emerald-600/30 text-emerald-400 hover:bg-emerald-600/50";
    default:
      return "bg-indigo-600/30 text-indigo-400 hover:bg-indigo-600/50";
  }
};

// --- Main Component ---
const Practice = () => {
  // --- State Hooks ---
  const [openSection, setOpenSection] = React.useState("Arrays & Hashing");
  const [filter, setFilter] = React.useState("All");
  const [searchTerm, setSearchTerm] = React.useState("");
  
  // --- Main State with Local Storage ---
  const [sectionsData, setSectionsData] = React.useState(() => {
    try {
      const savedData = localStorage.getItem("dsaTrackerData");
      if (savedData) {
        return JSON.parse(savedData);
      }
    } catch (error) {
      console.error("Could not parse local storage data:", error);
    }
    return getInitialData();
  });

  // --- Effect to Save to Local Storage ---
  React.useEffect(() => {
    try {
      localStorage.setItem("dsaTrackerData", JSON.stringify(sectionsData));
    } catch (error) {
      console.error("Could not save data to local storage:", error);
    }
  }, [sectionsData]);

  // --- Event Handlers ---
  const handleToggleComplete = (sectionIndex, questionIndex) => {
    // Create a new copy of the sections data
    const newSectionsData = [...sectionsData];
    // Create a new copy of the specific section
    const newSection = { ...newSectionsData[sectionIndex] };
    // Create a new copy of the questions array
    const newQuestions = [...newSection.questions];
    // Create a new copy of the specific question and toggle completion
    newQuestions[questionIndex] = {
      ...newQuestions[questionIndex],
      isCompleted: !newQuestions[questionIndex].isCompleted,
    };
    
    // Update the copies
    newSection.questions = newQuestions;
    newSectionsData[sectionIndex] = newSection;
    
    // Set the new state
    setSectionsData(newSectionsData);
  };

  const difficultyLevels = ["All", "Easy", "Medium", "Hard"];

  return (
    <div className="flex-1 bg-[#0B0C10] text-white p-8 overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Course Curriculum</h1>
        <div className="flex items-center gap-2 bg-[#1F2833] px-3 py-2 rounded-lg w-72 shadow-inner">
          <IconSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search questions..."
            className="bg-transparent outline-none text-sm text-gray-300 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Difficulty Filters */}
      <div className="flex gap-3 mb-6">
        {difficultyLevels.map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === level
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-[#1F2833] text-gray-300 hover:bg-[#2E3A48]"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-5">
        {sectionsData.map((section, sIndex) => {
          // --- Dynamic Calculations ---
          const total = section.questions.length;
          const completed = section.questions.filter(q => q.isCompleted).length;
          const progress = total > 0 ? (completed / total) * 100 : 0;
          
          // --- Filtering Logic ---
          const filteredQuestions = section.questions
            .filter(q => filter === "All" || q.difficulty === filter)
            .filter(q => q.title.toLowerCase().includes(searchTerm.toLowerCase()));

          return (
            <div
              key={section.title}
              className="bg-[#1F2833] rounded-lg shadow-md transition-all"
            >
              {/* Section Header */}
              <div
                className="flex justify-between items-center cursor-pointer p-5"
                onClick={() =>
                  setOpenSection(
                    openSection === section.title ? "" : section.title
                  )
                }
              >
                <div>
                  <h2 className="text-lg font-semibold">{section.title}</h2>
                  {/* Progress Text (Dynamic) */}
                  <p className="text-sm text-gray-400">
                    {completed}/{total} Completed
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {/* Progress Bar (Dynamic) */}
                  <div className="w-48 bg-gray-700 h-2 rounded-full hidden md:block">
                    <div
                      className="h-2 bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  {openSection === section.title ? (
                    <IconChevronUp className="text-gray-400" />
                  ) : (
                    <IconChevronDown className="text-gray-400" />
                  )}
                </div>
              </div>
              
              {/* Topic List (Collapsible) */}
              {openSection === section.title && (
                <div className="pb-2 px-5">
                  <div className="space-y-3 border-t border-gray-700 pt-3">
                    {filteredQuestions.length > 0 ? (
                      filteredQuestions.map((question, qIndex) => {
                        // Find the original index to update state correctly
                        const originalQIndex = section.questions.findIndex(q => q.id === question.id);
                        return (
                          <div
                            key={question.id}
                            className="flex justify-between items-center bg-[#0B0C10] p-3 rounded-md"
                          >
                            <div className="flex items-center gap-3">
                              {/* Custom Checkbox */}
                              <button
                                onClick={() => handleToggleComplete(sIndex, originalQIndex)}
                                className="text-2xl text-gray-500 hover:text-blue-500 transition-colors"
                              >
                                {question.isCompleted ? (
                                  <IconRadioChecked className="text-blue-500" />
                                ) : (
                                  <IconRadioCheck />
                                )}
                              </button>
                              <div>
                                <p className={`text-sm font-medium ${question.isCompleted ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                                  {question.title}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {/* Difficulty Badge */}
                              <span
                                className={`text-xs px-3 py-1 rounded-full font-medium ${getDifficultyClass(
                                  question.difficulty
                                )}`}
                              >
                                {question.difficulty}
                              </span>
                              {/* Platform Link */}
                              <a
                                href={question.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-xs px-3 py-1 rounded-lg font-medium transition-all ${getPlatformClass(
                                  question.platform
                                )}`}
                              >
                                {question.platform}
                              </a>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-gray-400 text-sm italic p-3 text-center">
                        {section.questions.length === 0
                          ? "No questions added for this section yet."
                          : "No questions match your current filter."}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Practice;