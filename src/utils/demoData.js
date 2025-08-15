/**
 * Demo data for testing the Notes App
 */

export const demoNotes = [
  {
    id: 'demo_1',
    title: 'Welcome to Notes App!',
    content: `This is your first note in the Notes App! 

Here are some features to try:

🎨 **Theme Support**: Toggle between light and dark themes using the theme button in the header.

🔍 **Search**: Use the search bar to find notes by title, content, or tags.

🏷️ **Tags**: Add tags to organize your notes. Try adding tags like "welcome", "demo", or "important".

⭐ **Favorites**: Tap the star icon to mark notes as favorites for quick access.

📤 **Export**: Export your notes in JSON or text format from the settings menu.

✏️ **Rich Editing**: Create and edit notes with real-time word and character counts.

Feel free to edit this note or create new ones!`,
    tags: ['welcome', 'demo', 'features'],
    isFavorite: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    wordCount: 89,
    characterCount: 568,
  },
  {
    id: 'demo_2',
    title: 'Shopping List',
    content: `📝 **Grocery Shopping List**

**Fruits & Vegetables:**
- 🍎 Apples (3-4 pieces)
- 🥕 Carrots
- 🥬 Lettuce
- 🍌 Bananas
- 🍅 Tomatoes

**Dairy & Protein:**
- 🥛 Milk (2 liters)
- 🧀 Cheese
- 🥚 Eggs (dozen)
- 🐟 Salmon

**Pantry Items:**
- 🍞 Bread
- 🍝 Pasta
- 🍚 Rice
- 🫒 Olive oil

**Household:**
- 🧽 Dish soap
- 🧻 Paper towels

Total estimated: $65-80`,
    tags: ['shopping', 'groceries', 'list'],
    isFavorite: false,
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    wordCount: 45,
    characterCount: 298,
  },
  {
    id: 'demo_3',
    title: 'Meeting Notes - Project Alpha',
    content: `📅 **Date**: ${new Date().toLocaleDateString()}
👥 **Attendees**: Sarah, Mike, Jessica, David
⏰ **Duration**: 1 hour

**Agenda Items:**

1. **Project Timeline Review**
   - Current progress: 65% complete
   - Expected completion: End of next month
   - No major blockers identified

2. **Budget Update**
   - Remaining budget: $15,000
   - Additional resources may be needed for testing phase

3. **Next Steps**
   - Finalize user testing scenarios (Sarah)
   - Complete database optimization (Mike)
   - Prepare demo for stakeholders (Jessica)
   - Update project documentation (David)

**Action Items:**
- [ ] Schedule user testing sessions by Friday
- [ ] Review database performance metrics
- [ ] Prepare presentation slides for board meeting
- [ ] Update risk assessment document

**Next Meeting**: Same time next week`,
    tags: ['meeting', 'work', 'project-alpha'],
    isFavorite: true,
    createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
    wordCount: 134,
    characterCount: 891,
  },
  {
    id: 'demo_4',
    title: 'React Native Learning Path',
    content: `🚀 **React Native Study Guide**

**Fundamentals (Week 1-2):**
- ✅ JavaScript ES6+ features
- ✅ React basics (components, props, state)
- ✅ JSX syntax and patterns
- ⏳ React hooks (useState, useEffect)

**React Native Core (Week 3-4):**
- ⏳ Navigation (React Navigation)
- ⏳ Styling with StyleSheet
- ⏳ Platform-specific code
- ❌ Debugging techniques

**Advanced Topics (Week 5-6):**
- ❌ State management (Redux/Context)
- ❌ API integration
- ❌ AsyncStorage & persistence
- ❌ Performance optimization

**Project Phase (Week 7-8):**
- ❌ Build a complete app
- ❌ Testing strategies
- ❌ Deployment to app stores

**Resources:**
- React Native documentation
- React Navigation docs
- Expo documentation
- YouTube tutorials`,
    tags: ['learning', 'react-native', 'programming', 'study'],
    isFavorite: false,
    createdAt: new Date(Date.now() - 604800000).toISOString(), // 1 week ago
    updatedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    wordCount: 98,
    characterCount: 734,
  },
  {
    id: 'demo_5',
    title: 'Recipe: Chocolate Chip Cookies',
    content: `🍪 **Classic Chocolate Chip Cookies**

**Ingredients:**
- 2¼ cups all-purpose flour
- 1 tsp baking soda
- 1 tsp salt
- 1 cup butter, softened
- ¾ cup granulated sugar
- ¾ cup brown sugar
- 2 large eggs
- 2 tsp vanilla extract
- 2 cups chocolate chips

**Instructions:**
1. Preheat oven to 375°F (190°C)
2. Mix flour, baking soda, and salt in a bowl
3. Cream butter with both sugars until fluffy
4. Beat in eggs and vanilla
5. Gradually add flour mixture
6. Stir in chocolate chips
7. Drop rounded tablespoons on ungreased sheets
8. Bake 9-11 minutes until golden brown
9. Cool on sheets for 2 minutes, then transfer

**Tips:**
- Don't overmix the dough
- Use room temperature ingredients
- Slightly underbake for chewy cookies

Makes about 48 cookies 🍪`,
    tags: ['recipe', 'baking', 'dessert', 'cookies'],
    isFavorite: true,
    createdAt: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
    updatedAt: new Date(Date.now() - 432000000).toISOString(),
    wordCount: 124,
    characterCount: 823,
  },
];

/**
 * Load demo data into the app
 * @param {Function} addNote - Function to add notes
 */
export const loadDemoData = async (addNote) => {
  try {
    for (const note of demoNotes) {
      await addNote({
        title: note.title,
        content: note.content,
        tags: note.tags,
        isFavorite: note.isFavorite,
      });
    }
    return true;
  } catch (error) {
    console.error('Error loading demo data:', error);
    return false;
  }
};

/**
 * Get demo tags for tag selector
 */
export const getDemoTags = () => {
  const allTags = demoNotes.flatMap(note => note.tags || []);
  return [...new Set(allTags)].sort();
};
