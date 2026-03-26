// ═══════════════════════════════════════════════════════
//  NEURORECOVER Y — Data Module
//  All content: exercises, meals, tips, game data
// ═══════════════════════════════════════════════════════

const DATA = {

  // ─── DAILY TIPS ───────────────────────────────────────
  tips: [
    "💧 Start your day with a large glass of water. Your brain lost moisture overnight and rehydration improves focus and mood.",
    "🧠 Neuroplasticity is strongest in the morning. Tackle your brain training session within the first 2 hours of waking.",
    "🚶 Even a 10-minute walk boosts BDNF — your brain's growth hormone — by up to 30%. Every step counts.",
    "🐟 Omega-3 fatty acids found in salmon, sardines and walnuts rebuild myelin sheaths damaged by stroke.",
    "😴 Your brain consolidates recovery during deep sleep. Protect 7–8 hours and stick to a consistent sleep schedule.",
    "🍇 Blueberries contain anthocyanins that improve communication between brain cells. A handful a day is perfect.",
    "🎵 Listening to music you love activates the reward system and promotes neural repair — make it part of your day.",
    "🤲 Fine motor exercises like writing, drawing or handling small objects rebuild hand-brain neural pathways.",
    "🧘 Five minutes of deep breathing reduces cortisol, which, when elevated, damages hippocampal neurons.",
    "🥗 The Mediterranean diet reduces the risk of a second stroke by up to 33%. Olive oil, fish, legumes, vegetables.",
    "🔄 Repetition is the engine of neuroplasticity. Doing something 300–500 times begins to form lasting neural pathways.",
    "🫀 Aerobic exercise 20–30 min/day increases cerebral blood flow and promotes neurogenesis in the hippocampus.",
    "🌿 Turmeric's curcumin crosses the blood-brain barrier and has powerful anti-neuroinflammatory properties.",
    "📖 Reading engages attention, language and visual processing simultaneously — a true multi-network workout.",
    "🤝 Social connection activates the prefrontal cortex and has been shown to accelerate post-stroke recovery.",
    "☀️ 15 minutes of morning sunlight regulates circadian rhythms and serotonin — both critical for brain repair.",
    "🥚 Eggs are rich in choline, essential for producing acetylcholine — the neurotransmitter of memory and learning.",
    "🌰 Walnuts look like tiny brains for a reason: they're packed with DHA, the key building block of brain cell membranes.",
    "🏋️ Resistance training 2×/week improves executive function, working memory and processing speed.",
    "🫐 Dark chocolate (70%+) increases cerebral blood flow and releases endorphins that support mood and motivation.",
    "🧩 Challenge yourself slightly beyond your comfort zone — that's where the best neural growth happens.",
    "🌱 Your brain is not fixed. Recovery is possible at any stage — it just requires consistency and the right inputs.",
    "🍵 Green tea contains L-theanine which promotes calm alertness without the anxiety spike of coffee.",
    "💃 Dancing combines aerobic exercise, balance, coordination and rhythm — one of the most complete brain workouts.",
    "🫁 Box breathing (4-4-4-4) activates the parasympathetic nervous system and can reduce post-stroke anxiety.",
    "🥦 Broccoli contains sulforaphane which protects neurons from oxidative stress and inflammation.",
    "⏱️ Short, frequent practice sessions are more effective than long, infrequent ones for neuroplasticity.",
    "🎯 Focused attention is a trainable skill. Each attention exercise extends your concentration window over time.",
  ],

  // ─── MOVEMENT EXERCISES ────────────────────────────────
  exercises: {
    gentle: [
      {
        id: "g1",
        icon: "🖐️",
        name: "Finger Spread & Close",
        desc: "Open your hand as wide as possible, spreading all fingers apart. Hold for 3 seconds, then slowly close into a fist. This activates fine motor pathways and promotes hand recovery.",
        sets: "3 sets × 10 reps each hand",
        duration: 180,
        tags: ["Fine Motor", "Beginner"]
      },
      {
        id: "g2",
        icon: "🦶",
        name: "Ankle Circles",
        desc: "Sitting comfortably, slowly rotate your ankle clockwise 10 times, then counter-clockwise 10 times. Switch feet. This improves circulation and ankle flexibility.",
        sets: "2 sets × 10 circles each direction",
        duration: 120,
        tags: ["Circulation", "Beginner"]
      },
      {
        id: "g3",
        icon: "💪",
        name: "Shoulder Rolls",
        desc: "Sit or stand tall. Slowly roll your shoulders forward 5 times in large circles, then backward 5 times. Releases tension and improves upper body mobility.",
        sets: "2 sets × 5 rolls each direction",
        duration: 90,
        tags: ["Mobility", "Beginner"]
      },
      {
        id: "g4",
        icon: "🙆",
        name: "Seated Marching",
        desc: "Sit on a firm chair. Lift one knee up toward your chest, lower it, then lift the other. Like marching in place. Activates hip flexors and improves motor coordination.",
        sets: "3 sets × 20 alternating lifts",
        duration: 180,
        tags: ["Strength", "Beginner"]
      },
      {
        id: "g5",
        icon: "👊",
        name: "Hand Squeeze (Putty/Ball)",
        desc: "Hold a soft therapy ball or rolled towel. Squeeze firmly for 5 seconds, then fully release. Rebuilds grip strength and forearm neural pathways.",
        sets: "3 sets × 10 squeezes each hand",
        duration: 180,
        tags: ["Grip Strength", "Beginner"]
      }
    ],
    aerobic: [
      {
        id: "a1",
        icon: "🚶",
        name: "Brisk Walking",
        desc: "Walk at a pace that slightly elevates your heart rate — you should be able to speak in short sentences. Even 10 minutes boosts BDNF (brain growth hormone) by up to 30%.",
        sets: "1 session",
        duration: 1200,
        tags: ["Cardio", "BDNF", "Brain Health"]
      },
      {
        id: "a2",
        icon: "🪑",
        name: "Seated Chair Boxing",
        desc: "Sitting upright, punch forward alternately with both arms in a controlled boxing motion. Keep your core engaged. Elevates heart rate without requiring balance.",
        sets: "3 rounds × 60 seconds",
        duration: 240,
        tags: ["Cardio", "Coordination"]
      },
      {
        id: "a3",
        icon: "🦵",
        name: "Seated Leg Lifts",
        desc: "Sit tall, extend one leg straight out and hold for 3 seconds, then lower. Strengthens quadriceps and improves blood flow to the lower body and brain.",
        sets: "3 sets × 12 reps each leg",
        duration: 300,
        tags: ["Strength", "Circulation"]
      },
      {
        id: "a4",
        icon: "💃",
        name: "Rhythm Movement",
        desc: "Put on music you enjoy and move to the beat — sitting or standing. Sway, tap your feet, move your arms. Dance-based movement combines aerobic benefit with neural reward.",
        sets: "2 songs (6–8 minutes)",
        duration: 480,
        tags: ["Cardio", "Joy", "Neural Reward"]
      },
      {
        id: "a5",
        icon: "🏊",
        name: "Arm Swimming",
        desc: "Simulate freestyle swimming arm strokes — reach forward, pull back, alternating arms. Coordinate with slow breathing. Builds shoulder strength and bilateral coordination.",
        sets: "3 rounds × 45 seconds",
        duration: 180,
        tags: ["Coordination", "Aerobic"]
      }
    ],
    balance: [
      {
        id: "b1",
        icon: "🧍",
        name: "Single Leg Stand",
        desc: "Stand near a wall or counter for safety. Lift one foot slightly off the ground and hold. Focus your eyes on a fixed point to help. Trains proprioception and balance control.",
        sets: "Hold 20–30 seconds × 3 each leg",
        duration: 240,
        tags: ["Balance", "Proprioception"]
      },
      {
        id: "b2",
        icon: "🦶",
        name: "Heel-to-Toe Walk",
        desc: "Walk in a straight line placing one foot directly in front of the other, heel touching toe with each step. Use a wall if needed. Activates the cerebellum balance circuits.",
        sets: "3 × 10 steps forward + back",
        duration: 300,
        tags: ["Balance", "Coordination"]
      },
      {
        id: "b3",
        icon: "⬆️",
        name: "Sit-to-Stand",
        desc: "From a chair, fold arms across chest and stand up using leg power only (no hands). Sit back down slowly. One of the most important functional exercises for independence.",
        sets: "3 sets × 8 reps",
        duration: 240,
        tags: ["Strength", "Balance", "Functional"]
      },
      {
        id: "b4",
        icon: "🧘",
        name: "Weight Shifting",
        desc: "Stand with feet hip-width apart. Slowly shift your weight to the right foot, hold 5 seconds, then to the left. Trains lateral balance control and ankle stability.",
        sets: "3 sets × 10 shifts each side",
        duration: 180,
        tags: ["Balance", "Stability"]
      },
      {
        id: "b5",
        icon: "🐾",
        name: "Stepping Sideways",
        desc: "Step sideways to the right 5 steps, then back to the left 5 steps. Keep eyes forward. This activates lateral stabilizer muscles and improves fall prevention.",
        sets: "3 rounds",
        duration: 180,
        tags: ["Balance", "Lateral Movement"]
      }
    ],
    "fine-motor": [
      {
        id: "f1",
        icon: "✏️",
        name: "Writing Practice",
        desc: "Write your name, the alphabet, or short sentences by hand. If writing is difficult, trace letters first. This directly activates hand-brain neural pathways and rebuilds fine motor control.",
        sets: "10 minutes",
        duration: 600,
        tags: ["Fine Motor", "Language", "Neural"]
      },
      {
        id: "f2",
        icon: "🧵",
        name: "Coin Manipulation",
        desc: "Place a handful of coins on a table. Using your affected hand, pick up and stack coins one by one, then unstack them. Trains pincer grasp and dexterity.",
        sets: "3 sets × 2 minutes",
        duration: 360,
        tags: ["Dexterity", "Pincer Grasp"]
      },
      {
        id: "f3",
        icon: "🖌️",
        name: "Drawing & Tracing",
        desc: "Draw simple shapes — circles, squares, spirals — or trace patterns from a book. Bridges visual processing with hand control and activates bilateral brain regions.",
        sets: "10 minutes",
        duration: 600,
        tags: ["Fine Motor", "Visual Motor"]
      },
      {
        id: "f4",
        icon: "🔘",
        name: "Button & Zip Practice",
        desc: "Practice buttoning and unbuttoning a shirt, or zipping and unzipping a jacket. These functional tasks directly rebuild the neural patterns needed for daily independence.",
        sets: "5 rounds of button + unbutton",
        duration: 300,
        tags: ["ADL", "Fine Motor", "Functional"]
      },
      {
        id: "f5",
        icon: "🧩",
        name: "Peg Board or Lego",
        desc: "Insert pegs into a board, or assemble Lego/building blocks. The repetitive grasping and placing motion precisely targets hand-arm motor recovery pathways.",
        sets: "10 minutes",
        duration: 600,
        tags: ["Dexterity", "Motor Recovery"]
      }
    ],
    stretching: [
      {
        id: "s1",
        icon: "🌿",
        name: "Neck Side Stretch",
        desc: "Sitting tall, gently tilt your right ear toward your right shoulder until you feel a stretch. Hold 20 seconds. Repeat on left. Releases trapezius tension common after stroke.",
        sets: "3 × 20 seconds each side",
        duration: 180,
        tags: ["Flexibility", "Tension Relief"]
      },
      {
        id: "s2",
        icon: "🙌",
        name: "Overhead Reach",
        desc: "Interlace fingers and stretch arms above your head, palms toward ceiling. Hold and gently lean side to side. Opens the chest and activates shoulder range of motion.",
        sets: "Hold 30 seconds × 3",
        duration: 180,
        tags: ["Flexibility", "Shoulder"]
      },
      {
        id: "s3",
        icon: "🦵",
        name: "Seated Hamstring Stretch",
        desc: "Sit at the edge of your chair, extend one leg straight with heel on floor. Sit tall and hinge forward slightly at the hip. You'll feel a gentle pull behind the thigh.",
        sets: "Hold 30 seconds × 3 each leg",
        duration: 360,
        tags: ["Flexibility", "Hamstrings"]
      },
      {
        id: "s4",
        icon: "🤲",
        name: "Wrist & Forearm Stretch",
        desc: "Extend one arm forward, palm up. Use your other hand to gently press fingers back toward you. Hold 20 seconds, then reverse with palm down. Reduces spasticity.",
        sets: "3 × 20 seconds each position",
        duration: 240,
        tags: ["Flexibility", "Spasticity Relief"]
      },
      {
        id: "s5",
        icon: "🧘",
        name: "Diaphragmatic Breathing",
        desc: "Sit comfortably. Place one hand on your chest, one on your belly. Breathe in slowly for 4 counts — belly should rise first, then chest. Exhale for 6 counts. Activates the parasympathetic system.",
        sets: "10 deep breaths × 3 rounds",
        duration: 300,
        tags: ["Breathing", "Relaxation", "Nervous System"]
      }
    ]
  },

  // ─── NUTRITION ──────────────────────────────────────────
  meals: [
    // Day 0 (Sunday)
    {
      breakfast: { icon: "🥣", name: "Oat Porridge with Berries", desc: "Rolled oats with blueberries, a drizzle of honey and a handful of walnuts", nutrients: ["Omega-3", "Antioxidants", "Fibre"] },
      snack1:    { icon: "🫐", name: "Blueberry & Almond Mix", desc: "Fresh blueberries with a small handful of raw almonds", nutrients: ["Anthocyanins", "Vitamin E"] },
      lunch:     { icon: "🥗", name: "Mediterranean Salad", desc: "Mixed leaves, cherry tomatoes, cucumber, olives, feta, olive oil and lemon", nutrients: ["Polyphenols", "Healthy Fats", "Calcium"] },
      snack2:    { icon: "🥑", name: "Avocado on Rye Crispbread", desc: "Half an avocado mashed on rye crispbread with lemon and black pepper", nutrients: ["Monounsaturated Fat", "Potassium"] },
      dinner:    { icon: "🐟", name: "Baked Salmon with Vegetables", desc: "Oven-baked salmon fillet with broccoli, sweet potato and olive oil", nutrients: ["DHA", "Omega-3", "Vitamin D"] }
    },
    // Day 1 (Monday)
    {
      breakfast: { icon: "🍳", name: "Poached Eggs on Wholegrain Toast", desc: "2 poached eggs on wholegrain toast with spinach and a dash of olive oil", nutrients: ["Choline", "Protein", "B12"] },
      snack1:    { icon: "🍌", name: "Banana & Walnut", desc: "1 banana with a small handful of walnuts", nutrients: ["Potassium", "DHA", "Magnesium"] },
      lunch:     { icon: "🍲", name: "Lentil & Vegetable Soup", desc: "Red lentil soup with carrots, celery, turmeric and cumin", nutrients: ["Protein", "Curcumin", "Iron"] },
      snack2:    { icon: "🧀", name: "Greek Yogurt with Seeds", desc: "Full-fat Greek yogurt with a tablespoon of ground flaxseed and a drizzle of honey", nutrients: ["Probiotics", "Omega-3", "Calcium"] },
      dinner:    { icon: "🍗", name: "Grilled Chicken with Quinoa", desc: "Lean grilled chicken breast with quinoa and roasted Mediterranean vegetables", nutrients: ["Protein", "Magnesium", "B-vitamins"] }
    },
    // Day 2 (Tuesday)
    {
      breakfast: { icon: "🫐", name: "Berry Smoothie Bowl", desc: "Blended berries, banana, oat milk topped with granola, chia seeds and fresh fruit", nutrients: ["Antioxidants", "Omega-3", "Fibre"] },
      snack1:    { icon: "🥕", name: "Carrot Sticks & Hummus", desc: "Sliced carrots with homemade or shop-bought hummus", nutrients: ["Beta-carotene", "Protein", "Fibre"] },
      lunch:     { icon: "🥙", name: "Sardine & Avocado Wrap", desc: "Canned sardines with mashed avocado, salad and lemon in a wholegrain wrap", nutrients: ["Omega-3", "DHA", "Healthy Fats"] },
      snack2:    { icon: "🍎", name: "Apple & Almond Butter", desc: "1 apple sliced with 2 tablespoons of natural almond butter", nutrients: ["Quercetin", "Vitamin E", "Fibre"] },
      dinner:    { icon: "🥘", name: "Chickpea & Spinach Stew", desc: "Slow-cooked chickpeas with spinach, tomatoes, olive oil and fresh herbs", nutrients: ["Iron", "Folate", "Plant Protein"] }
    },
    // Day 3 (Wednesday)
    {
      breakfast: { icon: "🍞", name: "Wholegrain Toast with Nut Butter", desc: "Wholegrain toast with almond or peanut butter, banana slices and cinnamon", nutrients: ["Protein", "Healthy Fats", "Potassium"] },
      snack1:    { icon: "🫒", name: "Olives & Feta", desc: "A small bowl of mixed olives and a cube of feta cheese", nutrients: ["Polyphenols", "Calcium", "Healthy Fats"] },
      lunch:     { icon: "🥗", name: "Tuna Niçoise Salad", desc: "Canned tuna, boiled egg, green beans, olives and cherry tomatoes with olive oil", nutrients: ["Omega-3", "Protein", "Antioxidants"] },
      snack2:    { icon: "🫐", name: "Frozen Berry Smoothie", desc: "Blended frozen berries with coconut water and a teaspoon of ground flaxseed", nutrients: ["Anthocyanins", "Electrolytes", "Omega-3"] },
      dinner:    { icon: "🍝", name: "Vegetable Pasta Primavera", desc: "Wholegrain pasta with courgette, peppers, cherry tomatoes and basil pesto", nutrients: ["Complex Carbs", "Antioxidants", "Folate"] }
    },
    // Day 4 (Thursday)
    {
      breakfast: { icon: "🥣", name: "Overnight Oats", desc: "Oats soaked overnight with oat milk, chia seeds, grated apple and cinnamon", nutrients: ["Fibre", "Omega-3", "Slow-release Energy"] },
      snack1:    { icon: "🍫", name: "Dark Chocolate & Berries", desc: "2 squares of 70%+ dark chocolate with a small bowl of fresh raspberries", nutrients: ["Flavonoids", "Antioxidants", "Magnesium"] },
      lunch:     { icon: "🍜", name: "Miso Soup with Tofu & Seaweed", desc: "Traditional miso broth with soft tofu, wakame seaweed and spring onions", nutrients: ["Probiotics", "Iodine", "Plant Protein"] },
      snack2:    { icon: "🥜", name: "Handful of Mixed Nuts", desc: "A small handful of mixed walnuts, almonds, cashews and Brazil nuts", nutrients: ["Omega-3", "Selenium", "Vitamin E"] },
      dinner:    { icon: "🐟", name: "Mackerel with Roasted Vegetables", desc: "Smoked mackerel fillet with roasted sweet potato, beetroot and mixed seeds", nutrients: ["Omega-3", "Betaine", "Potassium"] }
    },
    // Day 5 (Friday)
    {
      breakfast: { icon: "🍳", name: "Spinach & Mushroom Omelette", desc: "3-egg omelette with spinach, mushrooms and a slice of wholegrain toast", nutrients: ["Choline", "B-vitamins", "Iron"] },
      snack1:    { icon: "🍊", name: "Citrus Fruit & Pistachios", desc: "1 orange or grapefruit with a small handful of pistachios", nutrients: ["Vitamin C", "Lutein", "Healthy Fats"] },
      lunch:     { icon: "🥗", name: "Greek Lentil Salad", desc: "Cooked lentils with diced cucumber, tomato, red onion, olive oil and oregano", nutrients: ["Plant Protein", "Polyphenols", "Iron"] },
      snack2:    { icon: "🧁", name: "Banana Oat Energy Balls", desc: "No-bake balls made with oats, banana, peanut butter and chia seeds", nutrients: ["Energy", "Omega-3", "Potassium"] },
      dinner:    { icon: "🍤", name: "Prawn & Vegetable Stir-fry", desc: "Prawns wok-fried with bok choy, broccoli, ginger and low-sodium soy sauce", nutrients: ["Lean Protein", "Antioxidants", "Iodine"] }
    },
    // Day 6 (Saturday)
    {
      breakfast: { icon: "🥞", name: "Buckwheat Pancakes", desc: "Buckwheat flour pancakes topped with Greek yogurt, fresh berries and honey", nutrients: ["Rutin", "Probiotics", "Antioxidants"] },
      snack1:    { icon: "🥝", name: "Kiwi & Flaxseeds", desc: "2 kiwis halved with a tablespoon of ground flaxseed on top", nutrients: ["Vitamin C", "Omega-3", "Actinidin"] },
      lunch:     { icon: "🥘", name: "Stuffed Bell Peppers", desc: "Bell peppers filled with quinoa, black beans, corn, herbs and a little cheese", nutrients: ["Vitamin C", "Plant Protein", "Lycopene"] },
      snack2:    { icon: "🍵", name: "Matcha Latte & Almonds", desc: "Oat milk matcha latte with a small handful of raw almonds", nutrients: ["L-theanine", "EGCG", "Vitamin E"] },
      dinner:    { icon: "🐠", name: "Sea Bass en Papillote", desc: "Sea bass fillet baked in parchment with lemon, capers, tomatoes and olives", nutrients: ["Omega-3", "Selenium", "Vitamin D"] }
    }
  ],

  brainFoods: [
    {
      group: "Omega-3 Rich Proteins",
      items: [
        { emoji: "🐟", name: "Salmon", why: "Highest DHA content — builds brain cell membranes" },
        { emoji: "🐡", name: "Sardines", why: "Omega-3, vitamin B12 and D — supports myelin repair" },
        { emoji: "🐟", name: "Mackerel", why: "Anti-inflammatory EPA and DHA — reduces neuroinflammation" },
        { emoji: "🥚", name: "Eggs", why: "Choline for acetylcholine — the memory neurotransmitter" },
        { emoji: "🫘", name: "Walnuts", why: "Plant-based ALA omega-3 and polyphenols for brain health" }
      ]
    },
    {
      group: "Antioxidant Powerhouses",
      items: [
        { emoji: "🫐", name: "Blueberries", why: "Anthocyanins improve neuron signalling and slow decline" },
        { emoji: "🍓", name: "Strawberries", why: "Fisetin supports long-term memory formation" },
        { emoji: "🍷", name: "Dark Grapes", why: "Resveratrol protects neurons from oxidative damage" },
        { emoji: "🍫", name: "Dark Chocolate", why: "Flavonoids increase cerebral blood flow and neuroplasticity" },
        { emoji: "🫑", name: "Colourful Veg", why: "Carotenoids and polyphenols reduce brain inflammation" }
      ]
    },
    {
      group: "Healthy Fats & Oils",
      items: [
        { emoji: "🫒", name: "Extra Virgin Olive Oil", why: "Oleocanthal — natural anti-inflammatory, protects neurons" },
        { emoji: "🥑", name: "Avocado", why: "Monounsaturated fats support blood flow to the brain" },
        { emoji: "🥥", name: "Coconut Oil (small amounts)", why: "MCTs provide alternative fuel for neurons in recovery" },
        { emoji: "🌰", name: "Almonds", why: "Vitamin E protects cell membranes from oxidative stress" },
        { emoji: "🌿", name: "Flaxseeds", why: "Richest plant source of ALA omega-3 and lignans" }
      ]
    },
    {
      group: "Brain-Boosting Plants",
      items: [
        { emoji: "🥦", name: "Broccoli", why: "Sulforaphane — neuroprotective compound, prevents cell death" },
        { emoji: "🌿", name: "Turmeric", why: "Curcumin crosses the blood-brain barrier to reduce inflammation" },
        { emoji: "🧄", name: "Garlic", why: "Allicin improves cerebral blood flow and memory formation" },
        { emoji: "🍵", name: "Green Tea", why: "L-theanine + EGCG: calm focus + neuronal protection" },
        { emoji: "🫘", name: "Legumes", why: "B vitamins and folate — critical for homocysteine metabolism" }
      ]
    }
  ],

  weeklyMenu: [
    { day: "Monday",    meals: { Breakfast: "Poached eggs on wholegrain toast with spinach", Snack: "Banana and walnuts", Lunch: "Lentil soup with turmeric and a slice of rye bread", Dinner: "Grilled salmon with roasted broccoli and sweet potato" } },
    { day: "Tuesday",   meals: { Breakfast: "Berry smoothie with chia seeds and oat milk", Snack: "Apple slices with almond butter", Lunch: "Sardine and avocado wholegrain wrap with salad", Dinner: "Chickpea stew with spinach and sourdough bread" } },
    { day: "Wednesday", meals: { Breakfast: "Porridge with blueberries, honey and ground flaxseed", Snack: "Greek yogurt with walnuts", Lunch: "Mixed salad with tuna, eggs, green beans and olive oil", Dinner: "Mackerel fillet with roasted vegetables and quinoa" } },
    { day: "Thursday",  meals: { Breakfast: "Wholegrain toast with nut butter and banana", Snack: "Handful of mixed nuts and dark chocolate", Lunch: "Miso soup with tofu, mushrooms and seaweed", Dinner: "Grilled chicken with Mediterranean vegetables and herbs" } },
    { day: "Friday",    meals: { Breakfast: "Spinach and mushroom omelette", Snack: "Orange and pistachios", Lunch: "Lentil salad with cucumber, tomato and olive oil", Dinner: "Prawn stir-fry with bok choy, broccoli and ginger" } },
    { day: "Saturday",  meals: { Breakfast: "Buckwheat pancakes with berries and Greek yogurt", Snack: "Kiwi with flaxseeds", Lunch: "Stuffed peppers with quinoa and black beans", Dinner: "Baked sea bass with lemon, olives and roasted cherry tomatoes" } },
    { day: "Sunday",    meals: { Breakfast: "Overnight oats with berries and chia seeds", Snack: "Avocado on rye crispbread", Lunch: "Mediterranean platter: hummus, olives, feta, raw veg", Dinner: "Slow-cooked lentil and vegetable dhal with brown rice" } }
  ],

  // ─── WORD GAME QUESTIONS ────────────────────────────────
  wordQuestions: [
    { word: "OCEAN",  prompt: "Think of something related to the ocean:", options: ["Wave", "Mountain", "Desert", "Forest"], correct: 0 },
    { word: "FIRE",   prompt: "Think of something related to fire:", options: ["Ice", "Smoke", "Rock", "Wind"], correct: 1 },
    { word: "DOCTOR", prompt: "Think of something related to a doctor:", options: ["Paintbrush", "Guitar", "Stethoscope", "Telescope"], correct: 2 },
    { word: "BIRD",   prompt: "Think of something related to a bird:", options: ["Scales", "Feather", "Claw", "Shell"], correct: 1 },
    { word: "MUSIC",  prompt: "Think of something related to music:", options: ["Hammer", "Melody", "Ladder", "Brick"], correct: 1 },
    { word: "SLEEP",  prompt: "Think of something related to sleep:", options: ["Pillow", "Shoes", "Fork", "Ladder"], correct: 0 },
    { word: "GARDEN", prompt: "Think of something related to a garden:", options: ["Engine", "Flower", "Circuit", "Invoice"], correct: 1 },
    { word: "JOURNEY",prompt: "Think of something related to a journey:", options: ["Armchair", "Recipe", "Compass", "Curtain"], correct: 2 },
    { word: "BRAIN",  prompt: "Think of something related to the brain:", options: ["Elbow", "Thought", "Knee", "Eyelash"], correct: 1 },
    { word: "MORNING",prompt: "Think of something related to morning:", options: ["Midnight", "Sunrise", "Moonlight", "Candle"], correct: 1 },
    { word: "WINTER", prompt: "Think of something related to winter:", options: ["Sunscreen", "Snow", "Sand", "Surfboard"], correct: 1 },
    { word: "KITCHEN",prompt: "Think of something related to a kitchen:", options: ["Tyre", "Spatula", "Ballot", "Telescope"], correct: 1 },
    { word: "MEMORY", prompt: "Think of something related to memory:", options: ["Sandpaper", "Recall", "Pipeline", "Ladder"], correct: 1 },
    { word: "RIVER",  prompt: "Think of something related to a river:", options: ["Current", "Chimney", "Trolley", "Calendar"], correct: 0 },
    { word: "SPORT",  prompt: "Think of something related to sport:", options: ["Oven", "Needle", "Trophy", "Curtain"], correct: 2 },
  ],

  // ─── ACHIEVEMENTS ──────────────────────────────────────
  achievements: [
    { id: "first_session",   icon: "🌟", name: "First Step",       desc: "Complete your first session",          condition: (s) => s.totalSessions >= 1 },
    { id: "three_day_streak",icon: "🔥", name: "On Fire",          desc: "3-day streak",                         condition: (s) => s.streak >= 3 },
    { id: "week_streak",     icon: "🏆", name: "Week Warrior",     desc: "7-day streak",                         condition: (s) => s.streak >= 7 },
    { id: "brain_ten",       icon: "🧠", name: "Brain Builder",    desc: "Complete 10 brain training sessions",  condition: (s) => s.brainSessions >= 10 },
    { id: "move_ten",        icon: "🏃", name: "Move Master",      desc: "Complete 10 movement sessions",        condition: (s) => s.moveSessions >= 10 },
    { id: "nutr_ten",        icon: "🥗", name: "Nutrition Ninja",  desc: "Log 10 nutrition sessions",            condition: (s) => s.nutrSessions >= 10 },
    { id: "fifty_sessions",  icon: "💎", name: "Diamond Effort",   desc: "Complete 50 total sessions",           condition: (s) => s.totalSessions >= 50 },
    { id: "hydration_hero",  icon: "💧", name: "Hydration Hero",   desc: "Complete daily hydration goal 5 times",condition: (s) => s.hydrationGoals >= 5 },
    { id: "month_streak",    icon: "🌙", name: "Unstoppable",      desc: "30-day streak",                        condition: (s) => s.streak >= 30 },
    { id: "all_games",       icon: "🎮", name: "Game Master",      desc: "Play all 5 brain games",               condition: (s) => s.gamesPlayed >= 5 },
  ]
};
