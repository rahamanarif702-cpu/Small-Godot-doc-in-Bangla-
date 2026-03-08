import { GDScriptConcept, BuildingBlock, GuideSection } from '../types';

export const ultimateGuide: GuideSection[] = [
  {
    id: 'intro',
    title: 'Introduction to Godot 4',
    titleBangla: 'গোডোট ৪ পরিচিতি',
    content: 'Godot 4 is a powerful, open-source game engine. It uses GDScript, a Python-like language optimized for game development. Key features include a unique Node-Scene system, Vulkan renderer, and a dedicated 2D/3D engine.',
    contentBangla: 'গোডোট ৪ একটি শক্তিশালী ওপেন-সোর্স গেম ইঞ্জিন। এটি জিডিস্ক্রিপ্ট ব্যবহার করে, যা গেম ডেভেলপমেন্টের জন্য অপ্টিমাইজ করা একটি পাইথন-সদৃশ ভাষা। এর প্রধান বৈশিষ্ট্যগুলোর মধ্যে রয়েছে অনন্য নোড-সিন সিস্টেম, ভলকান রেন্ডারার এবং ডেডিকেটেড ২ডি/৩ডি ইঞ্জিন।',
    order: 1
  },
  {
    id: 'nodes-scenes',
    title: 'The Node & Scene System',
    titleBangla: 'নোড এবং সিন সিস্টেম',
    content: 'Everything in Godot is a Node. Nodes are organized into Scenes. A Scene can be a player, a level, or a UI menu. Scenes can be instanced inside other scenes, allowing for modular game design.',
    contentBangla: 'গোডোটের সবকিছুই একটি নোড। নোডগুলো সিন-এ সাজানো থাকে। একটি সিন হতে পারে একজন প্লেয়ার, একটি লেভেল বা একটি ইউআই মেনু। সিনগুলো অন্য সিনের ভেতরে ইন্সট্যান্স করা যায়, যা মডুলার গেম ডিজাইন সহজ করে।',
    order: 2
  },
  {
    id: 'gdscript-basics',
    title: 'GDScript Fundamentals',
    titleBangla: 'জিডিস্ক্রিপ্ট এর মূল ভিত্তি',
    content: 'GDScript is indentation-based. Variables are declared with "var", constants with "const". Functions start with "func". It is dynamically typed by default but supports static typing for better performance and error checking.',
    contentBangla: 'জিডিস্ক্রিপ্ট ইনডেন্টেশন-ভিত্তিক। ভ্যারিয়েবল "var" এবং কনস্ট্যান্ট "const" দিয়ে ডিক্লেয়ার করা হয়। ফাংশন শুরু হয় "func" দিয়ে। এটি ডিফল্টভাবে ডাইনামিকালি টাইপড কিন্তু উন্নত পারফরম্যান্সের জন্য স্ট্যাটিক টাইপিং সাপোর্ট করে।',
    order: 3
  },
  {
    id: 'physics-engine',
    title: 'Physics & Collisions',
    titleBangla: 'ফিজিক্স এবং কলিশন',
    content: 'Godot has a built-in physics engine. CharacterBody2D is for player-controlled movement, RigidBody2D for physics-simulated objects, and StaticBody2D for environment. Collision layers and masks control which objects interact.',
    contentBangla: 'গোডোটের একটি বিল্ট-ইন ফিজিক্স ইঞ্জিন আছে। ক্যারেক্টার বডি ২ডি প্লেয়ার মুভমেন্টের জন্য, রিজিড বডি ২ডি ফিজিক্স সিমুলেশনের জন্য এবং স্ট্যাটিক বডি ২ডি পরিবেশের জন্য ব্যবহৃত হয়। কলিশন লেয়ার এবং মাস্ক নিয়ন্ত্রণ করে কোন অবজেক্ট কার সাথে ইন্টারঅ্যাক্ট করবে।',
    order: 4
  },
  {
    id: 'signals-events',
    title: 'Signals: Communication',
    titleBangla: 'সিগন্যাল: যোগাযোগ ব্যবস্থা',
    content: 'Signals allow nodes to communicate without being tightly coupled. When an event happens (like a button press), a signal is emitted. Other nodes can "connect" to this signal to react to the event.',
    contentBangla: 'সিগন্যাল নোডগুলোকে একে অপরের সাথে সরাসরি যুক্ত না হয়েও যোগাযোগ করতে দেয়। যখন কোনো ঘটনা ঘটে (যেমন বাটন প্রেস), একটি সিগন্যাল নির্গত হয়। অন্য নোডগুলো এই সিগন্যালে "কানেক্ট" হয়ে সেই ঘটনার প্রতিক্রিয়া জানাতে পারে।',
    order: 5
  },
  {
    id: 'ui-design',
    title: 'UI & User Interface',
    titleBangla: 'ইউআই এবং ইউজার ইন্টারফেস',
    content: 'Godot has a powerful UI system based on Control nodes. Containers handle automatic layout, while Themes allow for global styling. Anchors and margins ensure UI scales correctly across different screen sizes.',
    contentBangla: 'কন্ট্রোল নোড-এর ওপর ভিত্তি করে গোডোটের একটি শক্তিশালী ইউআই সিস্টেম রয়েছে। কন্টেইনারগুলো স্বয়ংক্রিয় লেআউট পরিচালনা করে, আর থিম গ্লোবাল স্টাইলিং করতে দেয়। অ্যাঙ্কর এবং মার্জিন নিশ্চিত করে যে ইউআই বিভিন্ন স্ক্রিন সাইজে সঠিকভাবে স্কেল হবে।',
    order: 6
  },
  {
    id: 'animation-system',
    title: 'Animation & Tweens',
    titleBangla: 'অ্যানিমেশন এবং টুইন',
    content: 'The AnimationPlayer node can animate any property of any node. For simple, code-based animations, Tweens are used. AnimationTree allows for complex state machines and blending between animations.',
    contentBangla: 'অ্যানিমেশন প্লেয়ার নোড যেকোনো নোডের যেকোনো প্রপার্টি অ্যানিমেট করতে পারে। সাধারণ কোড-ভিত্তিক অ্যানিমেশনের জন্য টুইন ব্যবহৃত হয়। অ্যানিমেশন ট্রি জটিল স্টেট মেশিন এবং অ্যানিমেশনের মধ্যে ব্লেন্ডিং করতে দেয়।',
    order: 7
  },
  {
    id: 'optimization',
    title: 'Optimization & Performance',
    titleBangla: 'অপ্টিমাইজেশন এবং পারফরম্যান্স',
    content: 'Performance is key. Use the Profiler to find bottlenecks. Optimize by using MultiMesh for repeated objects, reducing draw calls, and using appropriate collision shapes. Godot 4 also offers different rendering backends.',
    contentBangla: 'পারফরম্যান্স অত্যন্ত গুরুত্বপূর্ণ। প্রোফাইলার ব্যবহার করে গেমের ধীরগতির কারণ খুঁজে বের করুন। মাল্টি-মেশ ব্যবহার করে একই ধরণের অবজেক্ট অপ্টিমাইজ করুন, ড্র কল কমান এবং সঠিক কলিশন শেপ ব্যবহার করুন।',
    order: 8
  }
];

export const concepts: GDScriptConcept[] = [
  {
    id: 'variables',
    title: 'Variables & Data Types',
    titleBangla: 'ভ্যারিয়েবল এবং ডেটা টাইপ',
    description: 'Variables store data. Common types: int, float, bool, String, Vector2, Array, Dictionary.',
    descriptionBangla: 'ভ্যারিয়েবল ডেটা সংরক্ষণ করে। সাধারণ টাইপগুলো হলো: int, float, bool, String, Vector2, Array, Dictionary।',
    codeSnippet: 'var health: int = 100\nvar speed: float = 5.5\nvar name: String = "Godot"\nvar pos: Vector2 = Vector2(10, 20)',
    category: 'basics'
  },
  {
    id: 'export_vars',
    title: 'Export Variables (@export)',
    titleBangla: 'এক্সপোর্ট ভ্যারিয়েবল (@export)',
    description: 'Expose variables to the Godot Inspector for easy editing without changing code.',
    descriptionBangla: 'কোড পরিবর্তন না করেই সহজে এডিট করার জন্য ইন্সপেক্টরে ভ্যারিয়েবল প্রদর্শন করা।',
    codeSnippet: '@export var speed: float = 300.0\n@export var player_name: String = "Hero"\n@export_range(0, 100) var health: int = 100',
    category: 'basics'
  },
  {
    id: 'onready_vars',
    title: 'Onready Variables (@onready)',
    titleBangla: 'অনরেডি ভ্যারিয়েবল (@onready)',
    description: 'Initialize variables when the node and its children are ready in the scene tree.',
    descriptionBangla: 'নোড এবং এর চাইল্ডগুলো সিন ট্রিতে রেডি হওয়ার পর ভ্যারিয়েবল ইনিশিয়ালাইজ করা।',
    codeSnippet: '@onready var sprite = $Sprite2D\n@onready var timer = get_node("Timer")',
    category: 'basics'
  },
  {
    id: 'arrays',
    title: 'Arrays',
    titleBangla: 'অ্যারে (Arrays)',
    description: 'Ordered lists of items. Godot 4 supports typed arrays for better performance.',
    descriptionBangla: 'আইটেমগুলোর একটি সাজানো তালিকা। গোডোট ৪-এ উন্নত পারফরম্যান্সের জন্য টাইপড অ্যারে ব্যবহার করা যায়।',
    codeSnippet: 'var items: Array[String] = ["Sword", "Shield"]\nitems.append("Potion")\nprint(items[0]) # Sword',
    category: 'basics'
  },
  {
    id: 'loops',
    title: 'Loops (for & while)',
    titleBangla: 'লুপ (for এবং while)',
    description: 'Repeat code multiple times or iterate through collections.',
    descriptionBangla: 'কোড বারবার চালানো বা কোনো তালিকার প্রতিটি আইটেম চেক করা।',
    codeSnippet: 'for i in range(5):\n    print(i) # 0 to 4\n\nfor item in items:\n    print(item)\n\nwhile health > 0:\n    health -= 1',
    category: 'basics'
  },
  {
    id: 'conditionals',
    title: 'Conditionals (if/else/match)',
    titleBangla: 'কন্ডিশনাল (if/else/match)',
    description: 'Control the flow of your program based on conditions.',
    descriptionBangla: 'শর্তের ওপর ভিত্তি করে প্রোগ্রামের গতিপথ নিয়ন্ত্রণ করা।',
    codeSnippet: 'if score > 100:\n    print("Win")\nelif score > 50:\n    print("Good")\nelse:\n    print("Try again")\n\nmatch state:\n    "IDLE": play_idle()\n    "RUN": play_run()',
    category: 'basics'
  },
  {
    id: 'functions',
    title: 'Functions',
    titleBangla: 'ফাংশন (Functions)',
    description: 'Reusable blocks of code defined with the "func" keyword. Can take arguments and return values.',
    descriptionBangla: '"func" কীওয়ার্ড দিয়ে তৈরি কোডের ব্লক যা বারবার ব্যবহার করা যায়। এটি আর্গুমেন্ট নিতে পারে এবং ভ্যালু রিটার্ন করতে পারে।',
    codeSnippet: 'func add(a: int, b: int) -> int:\n    return a + b\n\nfunc _ready():\n    var result = add(5, 10)\n    print(result)',
    category: 'basics'
  },
  {
    id: 'lambda_funcs',
    title: 'Lambda Functions',
    titleBangla: 'ল্যাম্বডা ফাংশন (Lambda)',
    description: 'Anonymous functions that can be assigned to variables or passed as arguments.',
    descriptionBangla: 'বেনামী ফাংশন যা ভ্যারিয়েবলে অ্যাসাইন করা যায় বা আর্গুমেন্ট হিসেবে পাস করা যায়।',
    codeSnippet: 'var my_lambda = func(x): print(x)\nmy_lambda.call("Hello Lambda!")\n\n# Useful for sorting\nitems.sort_custom(func(a, b): return a.length() < b.length())',
    category: 'advanced'
  },
  {
    id: 'node_methods',
    title: 'Common Node Methods',
    titleBangla: 'সাধারণ নোড মেথডসমূহ',
    description: 'Essential methods used in almost every script: get_node(), add_child(), queue_free(), has_node().',
    descriptionBangla: 'প্রায় সব স্ক্রিপ্টে ব্যবহৃত প্রয়োজনীয় মেথড: get_node(), add_child(), queue_free(), has_node()।',
    codeSnippet: 'var player = get_node("Player")\nadd_child(new_enemy)\nqueue_free() # Deletes the node safely',
    category: 'nodes'
  },
  {
    id: 'scene_tree',
    title: 'Scene Tree Control',
    titleBangla: 'সিন ট্রি কন্ট্রোল',
    description: 'Manage the overall game state: changing scenes, pausing, or quitting.',
    descriptionBangla: 'গেমের সার্বিক অবস্থা পরিচালনা: সিন পরিবর্তন করা, পজ করা বা গেম থেকে বের হওয়া।',
    codeSnippet: 'get_tree().change_scene_to_file("res://level2.tscn")\nget_tree().paused = true\nget_tree().quit()',
    category: 'nodes'
  },
  {
    id: 'signals_basics',
    title: 'Signals',
    titleBangla: 'সিগন্যাল (Signals)',
    description: 'The observer pattern in Godot. Nodes emit signals when something happens.',
    descriptionBangla: 'গোডোটের অবজারভার প্যাটার্ন। কোনো ঘটনা ঘটলে নোডগুলো সিগন্যাল দেয়।',
    codeSnippet: 'signal health_changed(new_val)\n\nfunc take_damage(amount):\n    health -= amount\n    health_changed.emit(health)\n\n# Connecting via code\nplayer.health_changed.connect(_on_health_changed)',
    category: 'signals'
  },
  {
    id: 'vector_math',
    title: 'Vector Math',
    titleBangla: 'ভেক্টর ম্যাথ (Vector Math)',
    description: 'Essential for movement: length(), normalized(), dot(), cross(), distance_to().',
    descriptionBangla: 'মুভমেন্টের জন্য প্রয়োজনীয়: length(), normalized(), dot(), cross(), distance_to()।',
    codeSnippet: 'var direction = (target - position).normalized()\nvar dist = position.distance_to(target)',
    category: 'math'
  },
  {
    id: 'math_functions',
    title: 'Built-in Math',
    titleBangla: 'বিল্ট-ইন ম্যাথ ফাংশন',
    description: 'Useful math utilities: abs(), clamp(), lerp(), sin(), cos(), floor(), ceil().',
    descriptionBangla: 'প্রয়োজনীয় ম্যাথ ইউটিলিটি: abs(), clamp(), lerp(), sin(), cos()।',
    codeSnippet: 'var hp = clamp(current_hp, 0, max_hp)\nvar smooth_pos = lerp(pos_a, pos_b, 0.1)\nvar absolute = abs(-5) # 5',
    category: 'math'
  },
  {
    id: 'input_handling',
    title: 'Input Handling',
    titleBangla: 'ইনপুট হ্যান্ডলিং',
    description: 'Detecting player input from keyboard, mouse, or controller.',
    descriptionBangla: 'কীবোর্ড, মাউস বা কন্ট্রোলার থেকে প্লেয়ারের ইনপুট সনাক্ত করা।',
    codeSnippet: 'if Input.is_action_pressed("move_right"):\n    velocity.x += 10\nif Input.is_action_just_pressed("jump"):\n    jump()',
    category: 'mechanics'
  },
  {
    id: 'delta_time',
    title: 'Delta Time',
    titleBangla: 'ডেল্টা টাইম (Delta)',
    description: 'The time elapsed since the last frame. Essential for frame-rate independent movement.',
    descriptionBangla: 'শেষ ফ্রেম থেকে অতিবাহিত সময়। ফ্রেম-রেট নির্বিশেষে মুভমেন্ট ঠিক রাখার জন্য অপরিহার্য।',
    codeSnippet: 'func _process(delta):\n    position.x += speed * delta',
    category: 'basics'
  },
  {
    id: 'enums',
    title: 'Enums',
    titleBangla: 'এনাম (Enums)',
    description: 'Named constants to make code more readable, especially for states.',
    descriptionBangla: 'কোড আরও পঠনযোগ্য করার জন্য নামযুক্ত ধ্রুবক (constants), বিশেষ করে স্টেট ম্যানেজমেন্টের জন্য।',
    codeSnippet: 'enum State { IDLE, RUN, JUMP }\nvar current_state = State.IDLE\n\nif current_state == State.IDLE:\n    print("Waiting...")',
    category: 'basics'
  },
  {
    id: 'classes',
    title: 'Classes & Inheritance',
    titleBangla: 'ক্লাস এবং ইনহেরিটেন্স',
    description: 'Define custom classes and inherit from other scripts.',
    descriptionBangla: 'কাস্টম ক্লাস তৈরি করা এবং অন্য স্ক্রিপ্ট থেকে বৈশিষ্ট্য গ্রহণ করা।',
    codeSnippet: 'class_name Player extends CharacterBody2D\n\n# In another script\nvar p = Player.new()',
    category: 'advanced'
  },
  {
    id: 'static_funcs',
    title: 'Static Functions',
    titleBangla: 'স্ট্যাটিক ফাংশন (Static)',
    description: 'Functions that belong to the class itself, not an instance. Can be called without creating an object.',
    descriptionBangla: 'এমন ফাংশন যা ক্লাসের নিজস্ব, কোনো অবজেক্ট তৈরি না করেই কল করা যায়।',
    codeSnippet: 'static func calculate_damage(base, multiplier):\n    return base * multiplier\n\n# Call it directly\nvar dmg = MyClass.calculate_damage(10, 1.5)',
    category: 'advanced'
  },
  {
    id: 'custom_resources',
    title: 'Custom Resources',
    titleBangla: 'কাস্টম রিসোর্স',
    description: 'Create data-only objects that can be saved as files and shared between nodes.',
    descriptionBangla: 'শুধুমাত্র ডেটা সমৃদ্ধ অবজেক্ট তৈরি করা যা ফাইল হিসেবে সেভ করা যায় এবং বিভিন্ন নোডের মধ্যে শেয়ার করা যায়।',
    codeSnippet: 'class_name ItemData extends Resource\n@export var name: String\n@export var icon: Texture2D\n\n# Usage\n@export var item: ItemData',
    category: 'advanced'
  },
  {
    id: 'file_access_detailed',
    title: 'File Access (Save/Load)',
    titleBangla: 'ফাইল অ্যাক্সেস (সেভ/লোড)',
    description: 'Read and write files to the user directory for saving game progress.',
    descriptionBangla: 'গেম প্রগ্রেস সেভ করার জন্য ইউজার ডিরেক্টরিতে ফাইল রাইট এবং রিড করা।',
    codeSnippet: 'var file = FileAccess.open("user://save.dat", FileAccess.WRITE)\nfile.store_string("Hello World")\nfile.close()\n\nvar read_file = FileAccess.open("user://save.dat", FileAccess.READ)\nvar content = read_file.get_as_text()',
    category: 'advanced'
  },
  {
    id: 'await_signals',
    title: 'Await & Coroutines',
    titleBangla: 'অ্যাওয়েট এবং কোরুটিন',
    description: 'Pause execution until a signal is emitted or a timer finishes.',
    descriptionBangla: 'একটি সিগন্যাল বা টাইমার শেষ না হওয়া পর্যন্ত কোড চালানো থামিয়ে রাখা।',
    codeSnippet: 'await get_tree().create_timer(1.0).timeout\nawait signal_name',
    category: 'advanced'
  },
  {
    id: 'json_handling',
    title: 'JSON Handling',
    titleBangla: 'জেসন হ্যান্ডলিং (JSON)',
    description: 'Convert data to strings for saving and back to objects for loading.',
    descriptionBangla: 'সেভ করার জন্য ডেটাকে স্ট্রিং-এ রূপান্তর এবং লোড করার জন্য পুনরায় অবজেক্টে রূপান্তর।',
    codeSnippet: 'var data = {"name": "Hero", "level": 5}\nvar json_string = JSON.stringify(data)\n\nvar json = JSON.new()\njson.parse(json_string)\nvar loaded_data = json.get_data()',
    category: 'advanced'
  },
  {
    id: 'setters_getters',
    title: 'Setters & Getters',
    titleBangla: 'সেটার এবং গেটার (Set/Get)',
    description: 'Run code automatically when a variable is changed or accessed.',
    descriptionBangla: 'যখন কোনো ভ্যারিয়েবল পরিবর্তন বা অ্যাক্সেস করা হয় তখন স্বয়ংক্রিয়ভাবে কোড চালানো।',
    codeSnippet: 'var health = 100: \n    set(value):\n        health = clamp(value, 0, 100)\n        update_ui()',
    category: 'basics'
  },
  {
    id: 'string_manipulation',
    title: 'String Manipulation',
    titleBangla: 'স্ট্রিং ম্যানিপুলেশন',
    description: 'Methods for working with text: format, split, replace, contains, to_lower, to_upper.',
    descriptionBangla: 'টেক্সট নিয়ে কাজ করার মেথড: format, split, replace, contains, to_lower, to_upper।',
    codeSnippet: 'var msg = "Hello %s" % "Godot"\nvar parts = "a,b,c".split(",")\nif msg.contains("Hello"): print("Hi!")',
    category: 'basics'
  },
  {
    id: 'dictionaries_adv',
    title: 'Dictionaries',
    titleBangla: 'ডিকশনারি (Dictionaries)',
    description: 'Store data in key-value pairs. Very useful for player stats or inventory.',
    descriptionBangla: 'কী-ভ্যালু পেয়ারে ডেটা সংরক্ষণ করা। প্লেয়ার স্ট্যাট বা ইনভেন্টরির জন্য খুব দরকারী।',
    codeSnippet: 'var stats = {"hp": 100, "mp": 50}\nstats["hp"] -= 10\nif stats.has("mp"): print(stats["mp"])',
    category: 'basics'
  },
  {
    id: 'random_numbers',
    title: 'Random Numbers',
    titleBangla: 'র‍্যান্ডম নাম্বার',
    description: 'Generating random values using randi(), randf(), and randf_range().',
    descriptionBangla: 'randi(), randf(), এবং randf_range() ব্যবহার করে র‍্যান্ডম ভ্যালু তৈরি করা।',
    codeSnippet: 'var r_int = randi() % 10 # 0-9\nvar r_float = randf_range(1.5, 5.0)',
    category: 'basics'
  },
  {
    id: 'viewport_coords',
    title: 'Viewport & Coordinates',
    titleBangla: 'ভিউ-পোর্ট এবং কোঅর্ডিনেটস',
    description: 'Understanding global vs local positions and mouse coordinates.',
    descriptionBangla: 'গ্লোবাল বনাম লোকাল পজিশন এবং মাউস কোঅর্ডিনেটস বোঝা।',
    codeSnippet: 'var mouse_pos = get_global_mouse_position()\nvar local_pos = to_local(global_pos)',
    category: 'math'
  },
  {
    id: 'groups_adv',
    title: 'Node Groups',
    titleBangla: 'নোড গ্রুপ',
    description: 'Organize nodes into groups to call methods on all of them at once.',
    descriptionBangla: 'নোডগুলোকে গ্রুপে সাজানো যাতে সবার ওপর একসাথে মেথড কল করা যায়।',
    codeSnippet: 'add_to_group("enemies")\nget_tree().call_group("enemies", "take_damage", 20)',
    category: 'mechanics'
  },
  {
    id: 'raycasting_adv',
    title: 'Advanced Raycasting',
    titleBangla: 'অ্যাডভান্সড রে-কাস্টিং',
    description: 'Using PhysicsDirectSpaceState2D to perform raycasts via code for complex detection.',
    descriptionBangla: 'জটিল ডিটেকশনের জন্য কোডের মাধ্যমে রে-কাস্ট করার পদ্ধতি।',
    codeSnippet: 'var space_state = get_world_2d().direct_space_state\nvar query = PhysicsRayQueryParameters2D.create(from, to)\nvar result = space_state.intersect_ray(query)',
    category: 'math'
  },
  {
    id: 'multimesh',
    title: 'MultiMeshInstance2D',
    titleBangla: 'মাল্টি-মেশ ইন্সট্যান্স (MultiMesh)',
    description: 'Used to draw thousands of identical objects (like grass or particles) very efficiently.',
    descriptionBangla: 'হাজার হাজার একই ধরণের অবজেক্ট (যেমন ঘাস বা পার্টিকেল) খুব দক্ষতার সাথে ড্র করার জন্য ব্যবহৃত হয়।',
    codeSnippet: 'multimesh.instance_count = 1000\nmultimesh.set_instance_transform(i, transform)',
    category: 'advanced'
  },
  {
    id: 'resources',
    title: 'Resource Loading',
    titleBangla: 'রিসোর্স লোডিং (load vs preload)',
    description: 'preload() loads at compile time, load() loads at runtime.',
    descriptionBangla: 'preload() কম্পাইল টাইমে লোড করে, load() রানটাইমে লোড করে।',
    codeSnippet: 'var scene = preload("res://main.tscn")\nvar img = load("res://icon.png")',
    category: 'advanced'
  },
  {
    id: 'callable',
    title: 'Callable',
    titleBangla: 'ক্যালেবল (Callable)',
    description: 'A built-in type representing a function. Can be stored in variables and passed around.',
    descriptionBangla: 'একটি বিল্ট-ইন টাইপ যা একটি ফাংশনকে রিপ্রেজেন্ট করে। এটি ভ্যারিয়েবলে সেভ করা এবং পাস করা যায়।',
    codeSnippet: 'var my_func = Callable(self, "_my_method")\nmy_func.call()\n\n# In Godot 4, signals use Callables\nbutton.pressed.connect(my_func)',
    category: 'advanced'
  },
  {
    id: 'signals_advanced_topics',
    title: 'Signals (Advanced)',
    titleBangla: 'সিগন্যাল (অ্যাডভান্সড)',
    description: 'Custom signals, connecting with arguments, and disconnecting.',
    descriptionBangla: 'কাস্টম সিগন্যাল তৈরি করা, আর্গুমেন্টসহ কানেক্ট করা এবং ডিসকানেক্ট করা।',
    codeSnippet: 'signal my_signal(value)\n\nfunc _ready():\n    my_signal.connect(_on_my_signal.bind("extra_arg"))\n\nfunc _on_my_signal(value, extra):\n    print(value, extra)',
    category: 'signals'
  },
  {
    id: 'groups',
    title: 'Groups',
    titleBangla: 'গ্রুপ (Groups)',
    description: 'Add nodes to groups and call methods on all members.',
    descriptionBangla: 'নোডগুলোকে গ্রুপে যুক্ত করা এবং গ্রুপের সব মেম্বারের ওপর মেথড কল করা।',
    codeSnippet: 'add_to_group("enemies")\nget_tree().call_group("enemies", "take_damage", 10)',
    category: 'nodes'
  },
  {
    id: 'raycasting',
    title: 'Raycasting',
    titleBangla: 'রে-কাস্টিং (Raycasting)',
    description: 'Detect objects in a line using RayCast2D or code.',
    descriptionBangla: 'একটি লাইনের মধ্যে অবজেক্ট সনাক্ত করা।',
    codeSnippet: 'if raycast.is_colliding():\n    var collider = raycast.get_collider()\n    print(collider.name)',
    category: 'mechanics'
  },
  {
    id: 'viewport',
    title: 'Viewport & Coordinates',
    titleBangla: 'ভিউ-পোর্ট এবং কোঅর্ডিনেটস',
    description: 'Global vs Local positions, mouse position.',
    descriptionBangla: 'গ্লোবাল বনাম লোকাল পজিশন এবং মাউস পজিশন বোঝা।',
    codeSnippet: 'var mouse_pos = get_global_mouse_position()\nvar local_pos = to_local(global_pos)',
    category: 'math'
  },
  {
    id: 'strings',
    title: 'String Manipulation',
    titleBangla: 'স্ট্রিং ম্যানিপুলেশন',
    description: 'Formatting, splitting, and replacing text.',
    descriptionBangla: 'টেক্সট ফরম্যাট করা, ভাগ করা এবং পরিবর্তন করা।',
    codeSnippet: 'var s = "Hello %s" % "Godot"\nvar parts = "a,b,c".split(",")\nvar replaced = s.replace("Hello", "Hi")',
    category: 'basics'
  },
  {
    id: 'dictionaries',
    title: 'Dictionaries',
    titleBangla: 'ডিকশনারি (Dictionaries)',
    description: 'Key-value pairs for storing data.',
    descriptionBangla: 'ডেটা সেভ করার জন্য কী-ভ্যালু পেয়ার।',
    codeSnippet: 'var dict = {"hp": 100, "name": "Hero"}\nprint(dict["hp"])\ndict["score"] = 50',
    category: 'basics'
  },
  {
    id: 'random',
    title: 'Random Numbers',
    titleBangla: 'র‍্যান্ডম নাম্বার',
    description: 'Generating random integers and floats.',
    descriptionBangla: 'র‍্যান্ডম পূর্ণসংখ্যা এবং দশমিক সংখ্যা তৈরি করা।',
    codeSnippet: 'var r_int = randi() % 10 # 0-9\nvar r_float = randf_range(1.5, 5.0)',
    category: 'basics'
  },
  {
    id: 'resources_adv',
    title: 'Resource Loading',
    titleBangla: 'রিসোর্স লোডিং',
    description: 'Loading scenes and textures dynamically.',
    descriptionBangla: 'ডাইনামিকভাবে সিন এবং টেক্সচার লোড করা।',
    codeSnippet: 'var scene = load("res://enemy.tscn")\nvar instance = scene.instantiate()\nadd_child(instance)',
    category: 'advanced'
  },
  {
    id: 'callables',
    title: 'Callables',
    titleBangla: 'ক্যালেবল (Callables)',
    description: 'Passing functions as variables.',
    descriptionBangla: 'ফাংশনকে ভ্যারিয়েবল হিসেবে পাস করা।',
    codeSnippet: 'var my_func = func(x): print(x)\nmy_func.call("Hello")',
    category: 'advanced'
  },
  {
    id: 'pooling',
    title: 'Object Pooling',
    titleBangla: 'অবজেক্ট পুলিং',
    description: 'Reusing objects to improve performance.',
    descriptionBangla: 'পারফরম্যান্স বাড়াতে অবজেক্ট পুনরায় ব্যবহার করা।',
    codeSnippet: 'var pool = []\nfunc get_obj():\n    if pool.is_empty(): return Obj.new()\n    return pool.pop_back()',
    category: 'advanced'
  },
  {
    id: 'object_pooling',
    title: 'Object Pooling',
    titleBangla: 'অবজেক্ট পুলিং (Object Pooling)',
    description: 'A performance optimization technique that reuses objects instead of creating and destroying them constantly.',
    descriptionBangla: 'একটি পারফরম্যান্স অপ্টিমাইজেশন টেকনিক যেখানে অবজেক্ট বারবার তৈরি এবং ধ্বংস না করে পুনরায় ব্যবহার করা হয়।',
    codeSnippet: 'var pool = []\nfunc get_bullet():\n    if pool.is_empty(): return Bullet.instantiate()\n    return pool.pop_back()',
    category: 'advanced'
  },
  {
    id: 'file_access_basics',
    title: 'File Access',
    titleBangla: 'ফাইল অ্যাক্সেস',
    description: 'Saving and loading data to files.',
    descriptionBangla: 'ফাইলে ডেটা সেভ করা এবং লোড করা।',
    codeSnippet: 'var file = FileAccess.open("user://save.dat", FileAccess.WRITE)\nfile.store_string("Hello")\nfile.close()',
    category: 'advanced'
  },
  {
    id: 'json',
    title: 'JSON Handling',
    titleBangla: 'জেসন (JSON) হ্যান্ডলিং',
    description: 'Parsing and stringifying JSON data.',
    descriptionBangla: 'জেসন ডেটা পার্স করা এবং স্ট্রিংয়ে রূপান্তর করা।',
    codeSnippet: 'var json_string = JSON.stringify(data)\nvar json = JSON.parse_string(json_string)',
    category: 'advanced'
  },
  {
    id: 'inheritance',
    title: 'Classes & Inheritance',
    titleBangla: 'ক্লাস এবং ইনহেরিটেন্স',
    description: 'Creating custom classes and inheriting from others.',
    descriptionBangla: 'কাস্টম ক্লাস তৈরি করা এবং অন্য ক্লাস থেকে ইনহেরিট করা।',
    codeSnippet: 'class_name MyPlayer extends CharacterBody2D\n\nfunc _ready():\n    super._ready()',
    category: 'advanced'
  },
  {
    id: 'setget',
    title: 'Setters & Getters',
    titleBangla: 'সেটার এবং গেটার',
    description: 'Running code when a variable is changed.',
    descriptionBangla: 'ভ্যারিয়েবল পরিবর্তন করার সময় কোড রান করা।',
    codeSnippet: 'var health = 100: \n    set(value): \n        health = clamp(value, 0, 100)\n        update_ui()',
    category: 'advanced'
  },
  {
    id: 'await',
    title: 'Await & Coroutines',
    titleBangla: 'অ্যাওয়েট এবং কোরুটিন',
    description: 'Waiting for signals or timers asynchronously.',
    descriptionBangla: 'অ্যাসিনক্রোনাসভাবে সিগন্যাল বা টাইমারের জন্য অপেক্ষা করা।',
    codeSnippet: 'await get_tree().create_timer(1.0).timeout\nprint("1 second passed")',
    category: 'advanced'
  },
  {
    id: 'typed_arrays',
    title: 'Typed Arrays',
    titleBangla: 'টাইপড অ্যারে',
    description: 'Arrays that only allow specific types (Godot 4).',
    descriptionBangla: 'অ্যারে যা শুধুমাত্র নির্দিষ্ট টাইপের ডেটা গ্রহণ করে।',
    codeSnippet: 'var enemies: Array[Node2D] = []',
    category: 'basics'
  },
  {
    id: 'physics_layers',
    title: 'Physics Layers & Masks',
    titleBangla: 'ফিজিক্স লেয়ার এবং মাস্ক',
    description: 'Layers define what an object IS. Masks define what an object scans FOR.',
    descriptionBangla: 'লেয়ার নির্ধারণ করে একটি অবজেক্ট কী। মাস্ক নির্ধারণ করে একটি অবজেক্ট কী খুঁজছে।',
    codeSnippet: '# Set in Inspector or via code\ncollision_layer = 1 # Layer 1\ncollision_mask = 2 # Scans Layer 2',
    category: 'physics'
  },
  {
    id: 'ui_containers',
    title: 'UI Containers',
    titleBangla: 'ইউআই কন্টেইনার',
    description: 'Nodes that automatically organize their children: HBoxContainer, VBoxContainer, GridContainer.',
    descriptionBangla: 'নোড যা স্বয়ংক্রিয়ভাবে তাদের চাইল্ডগুলোকে সাজায়: এইচ-বক্স, ভি-বক্স এবং গ্রিড কন্টেইনার।',
    codeSnippet: '# Just add children to a VBoxContainer\n# They will stack vertically automatically',
    category: 'ui'
  },
  {
    id: 'audio_buses',
    title: 'Audio Buses',
    titleBangla: 'অডিও বাস (Audio Buses)',
    description: 'Route audio through different channels (Master, Music, SFX) to apply effects globally.',
    descriptionBangla: 'বিভিন্ন চ্যানেলের (মাস্টার, মিউজিক, এসএফএক্স) মাধ্যমে অডিও পরিচালনা করা যাতে গ্লোবাল ইফেক্ট দেওয়া যায়।',
    codeSnippet: 'AudioServer.set_bus_volume_db(AudioServer.get_bus_index("Music"), -10.0)',
    category: 'audio'
  },
  {
    id: 'shaders_intro',
    title: 'Introduction to Shaders',
    titleBangla: 'শেডার পরিচিতি',
    description: 'Code that runs on the GPU to change how objects are rendered. Godot uses a language similar to GLSL.',
    descriptionBangla: 'জিপিইউ-তে চলা কোড যা অবজেক্টের রেন্ডারিং পরিবর্তন করে। গোডোট জিএলএসএল-এর মতো একটি ভাষা ব্যবহার করে।',
    codeSnippet: 'shader_type canvas_item;\nvoid fragment() {\n    COLOR = texture(TEXTURE, UV);\n    COLOR.b = 1.0; # Make it blueish\n}',
    category: 'shaders'
  },
  {
    id: 'rpc_networking',
    title: 'RPC (Remote Procedure Call)',
    titleBangla: 'আরপিসি (নেটওয়ার্কিং)',
    description: 'Call functions on other connected clients in a multiplayer game.',
    descriptionBangla: 'মাল্টিপ্লেয়ার গেমে অন্য কানেক্টেড ক্লায়েন্টের ওপর ফাংশন কল করা।',
    codeSnippet: '@rpc("any_peer")\nfunc update_score(new_score):\n    score = new_score',
    category: 'networking'
  },
  {
    id: 'optimization_draw_calls',
    title: 'Draw Calls & Batching',
    titleBangla: 'ড্র কল এবং ব্যাচিং',
    description: 'Reducing the number of commands sent to the GPU for better performance.',
    descriptionBangla: 'উন্নত পারফরম্যান্সের জন্য জিপিইউ-তে পাঠানো কমান্ডের সংখ্যা কমানো।',
    codeSnippet: '# Use MultiMeshInstance2D for many identical sprites\n# Use Sprite2D with AtlasTexture to batch draw calls',
    category: 'optimization'
  },
  {
    id: 'ui_themes',
    title: 'Themes & StyleBox',
    titleBangla: 'থিম এবং স্টাইলবক্স',
    description: 'Global styling for UI elements.',
    descriptionBangla: 'ইউআই এলিমেন্টের জন্য গ্লোবাল স্টাইলিং।',
    codeSnippet: '# Create a Theme resource and assign it to a Control node\n# Use StyleBoxFlat for simple colored backgrounds with borders',
    category: 'ui'
  },
  {
    id: 'raycasting_advanced',
    title: 'Advanced Raycasting',
    titleBangla: 'অ্যাডভান্সড রে-কাস্টিং',
    description: 'Querying the physics world directly from code.',
    descriptionBangla: 'কোড থেকে সরাসরি ফিজিক্স ওয়ার্ল্ড কুয়েরি করা।',
    codeSnippet: 'var query = PhysicsRayQueryParameters2D.create(from, to)\nvar result = get_world_2d().direct_space_state.intersect_ray(query)',
    category: 'physics'
  }
];

export const buildingBlocks: BuildingBlock[] = [
  {
    id: 'sprite2d',
    name: 'Sprite2D',
    nameBangla: 'স্প্রাইট ২ডি',
    usage: 'Displays a 2D texture or image.',
    usageBangla: 'একটি ২ডি টেক্সচার বা ছবি প্রদর্শন করে।',
    possibilities: 'Characters, backgrounds, items, icons.',
    possibilitiesBangla: 'ক্যারেক্টার, ব্যাকগ্রাউন্ড, আইটেম এবং আইকন।',
    example: 'texture = load("res://icon.png")'
  },
  {
    id: 'label',
    name: 'Label',
    nameBangla: 'লেবেল (Label)',
    usage: 'Displays plain text on the screen.',
    usageBangla: 'স্ক্রিনে প্লেইন টেক্সট প্রদর্শন করে।',
    possibilities: 'Score display, dialogue, UI messages.',
    possibilitiesBangla: 'স্কোর প্রদর্শন, ডায়ালগ এবং ইউআই মেসেজ।',
    example: 'text = "Score: " + str(score)'
  },
  {
    id: 'button',
    name: 'Button',
    nameBangla: 'বাটন (Button)',
    usage: 'Standard clickable UI element.',
    usageBangla: 'সাধারণ ক্লিকযোগ্য ইউআই এলিমেন্ট।',
    possibilities: 'Menus, inventory interaction, game start.',
    possibilitiesBangla: 'মেনু, ইনভেন্টরি ইন্টারঅ্যাকশন এবং গেম শুরু।',
    example: 'func _on_pressed(): print("Clicked!")'
  },
  {
    id: 'characterbody2d',
    name: 'CharacterBody2D',
    nameBangla: 'ক্যারাক্টার বডি ২ডি',
    usage: 'Specialized body for characters. Uses move_and_slide().',
    usageBangla: 'ক্যারেক্টারের জন্য বিশেষ বডি। move_and_slide() ব্যবহার করে।',
    possibilities: 'Platformers, top-down movement, gravity handling.',
    possibilitiesBangla: 'প্ল্যাটফর্মার, টপ-ডাউন মুভমেন্ট এবং গ্র্যাভিটি হ্যান্ডলিং।',
    example: 'velocity.y += gravity * delta\nmove_and_slide()'
  },
  {
    id: 'rigidbody2d',
    name: 'RigidBody2D',
    nameBangla: 'রিজিড বডি ২ডি',
    usage: 'Full physics simulation controlled by Godot\'s engine.',
    usageBangla: 'গোডোট ইঞ্জিনের মাধ্যমে নিয়ন্ত্রিত সম্পূর্ণ ফিজিক্স সিমুলেশন।',
    possibilities: 'Bouncing balls, falling crates, realistic collisions.',
    possibilitiesBangla: 'লাফানো বল, পড়ে যাওয়া ক্রেট এবং বাস্তবসম্মত কলিশন।',
    example: 'apply_impulse(Vector2(100, 0))'
  },
  {
    id: 'area2d',
    name: 'Area2D',
    nameBangla: 'এরিয়া ২ডি',
    usage: 'Detects when other nodes enter or exit its space.',
    usageBangla: 'অন্যান্য নোড যখন এর সীমানায় প্রবেশ বা বের হয় তখন তা সনাক্ত করে।',
    possibilities: 'Pickups, damage zones, triggers, portals.',
    possibilitiesBangla: 'পিকআপ আইটেম, ড্যামেজ জোন, ট্রিগার এবং পোর্টাল।',
    example: 'func _on_body_entered(body): body.die()'
  },
  {
    id: 'timer',
    name: 'Timer',
    nameBangla: 'টাইমার (Timer)',
    usage: 'Counts down time and emits a timeout signal.',
    usageBangla: 'সময় গণনা করে এবং শেষ হলে একটি টাইম-আউট সিগন্যাল দেয়।',
    possibilities: 'Cooldowns, spawning enemies, game time limits.',
    possibilitiesBangla: 'কুলডাউন, শত্রু স্পন করা এবং গেমের সময়সীমা।',
    example: 'wait_time = 2.0\nautostart = true'
  },
  {
    id: 'camera2d',
    name: 'Camera2D',
    nameBangla: 'ক্যামেরা ২ডি',
    usage: 'Controls what part of the world is visible.',
    usageBangla: 'বিশ্বের কোন অংশটি দৃশ্যমান হবে তা নিয়ন্ত্রণ করে।',
    possibilities: 'Player following, screen shake, zooming.',
    possibilitiesBangla: 'প্লেয়ার ফলো করা, স্ক্রিন শেক এবং জুমিং।',
    example: 'enabled = true\nmake_current()'
  },
  {
    id: 'animationplayer',
    name: 'AnimationPlayer',
    nameBangla: 'অ্যানিমেশন প্লেয়ার',
    usage: 'Node for creating and playing complex animations.',
    usageBangla: 'জটিল অ্যানিমেশন তৈরি এবং চালানোর জন্য নোড।',
    possibilities: 'Character animations, UI transitions, cutscenes.',
    possibilitiesBangla: 'ক্যারেক্টার অ্যানিমেশন, ইউআই ট্রানজিশন এবং কাটসিন।',
    example: 'play("walk")\nstop()'
  },
  {
    id: 'animationtree',
    name: 'AnimationTree',
    nameBangla: 'অ্যানিমেশন ট্রি',
    usage: 'Advanced animation blending and state machines.',
    usageBangla: 'উন্নত অ্যানিমেশন ব্লেন্ডিং এবং স্টেট মেশিন।',
    possibilities: 'Complex character movement states (idle -> walk -> run).',
    possibilitiesBangla: 'জটিল ক্যারেক্টার মুভমেন্ট স্টেট (অলস -> হাঁটা -> দৌড়ানো)।',
    example: 'set("parameters/conditions/is_walking", true)'
  },
  {
    id: 'audiostreamplayer2d',
    name: 'AudioStreamPlayer2D',
    nameBangla: 'অডিও প্লেয়ার ২ডি',
    usage: 'Plays positional 2D sound effects.',
    usageBangla: 'অবস্থানভিত্তিক ২ডি সাউন্ড ইফেক্ট বাজায়।',
    possibilities: 'Footsteps, explosions, ambient sounds.',
    possibilitiesBangla: 'পায়ের শব্দ, বিস্ফোরণ এবং পারিপার্শ্বিক শব্দ।',
    example: 'stream = load("res://jump.wav")\nplay()'
  },
  {
    id: 'tilemaplayer',
    name: 'TileMapLayer',
    nameBangla: 'টাইল-ম্যাপ লেয়ার',
    usage: 'Grid-based level design (Godot 4.3+).',
    usageBangla: 'গ্রিড-ভিত্তিক লেভেল ডিজাইন (গোডোট ৪.৩+)।',
    possibilities: 'Building levels, ground, walls, decorations.',
    possibilitiesBangla: 'লেভেল তৈরি, মাটি, দেয়াল এবং সাজসজ্জা।',
    example: 'set_cell(Vector2i(0, 0), source_id, atlas_coords)'
  },
  {
    id: 'navigationagent2d',
    name: 'NavigationAgent2D',
    nameBangla: 'ন্যাভিগেশন এজেন্ট ২ডি',
    usage: 'Used for pathfinding and avoiding obstacles.',
    usageBangla: 'পাথফাইন্ডিং এবং বাধা এড়ানোর জন্য ব্যবহৃত হয়।',
    possibilities: 'AI following player, enemy pathfinding.',
    possibilitiesBangla: 'এআই প্লেয়ারকে ফলো করা, শত্রুর পথ খোঁজা।',
    example: 'target_position = player.position\nvar next_pos = get_next_path_position()'
  },
  {
    id: 'parallaxbackground',
    name: 'ParallaxBackground',
    nameBangla: 'প্যারালাক্স ব্যাকগ্রাউন্ড',
    usage: 'Creates a 2D scrolling background effect with depth.',
    usageBangla: 'গভীরতা সহ একটি ২ডি স্ক্রোলিং ব্যাকগ্রাউন্ড ইফেক্ট তৈরি করে।',
    possibilities: 'Infinite scrolling backgrounds, layered scenery.',
    possibilitiesBangla: 'অবিরাম স্ক্রোলিং ব্যাকগ্রাউন্ড এবং লেয়ারযুক্ত দৃশ্য।',
    example: '# Add ParallaxLayer as child'
  },
  {
    id: 'tween',
    name: 'Tween',
    nameBangla: 'টুইন (Tween)',
    usage: 'Smoothly animate any property via code.',
    usageBangla: 'কোডের মাধ্যমে যেকোনো প্রপার্টি মসৃণভাবে অ্যানিমেট করা।',
    possibilities: 'Fading UI, smooth movement, scaling effects.',
    possibilitiesBangla: 'ইউআই ফেড করা, মসৃণ মুভমেন্ট এবং স্কেলিং ইফেক্ট।',
    example: 'var tween = create_tween()\ntween.tween_property(self, "modulate:a", 0.0, 1.0)'
  },
  {
    id: 'raycast2d',
    name: 'RayCast2D',
    nameBangla: 'রে-কাস্ট ২ডি',
    usage: 'A node that shoots a ray and reports collisions.',
    usageBangla: 'একটি নোড যা একটি রশ্মি নিক্ষেপ করে এবং কলিশন রিপোর্ট করে।',
    possibilities: 'AI vision, ground detection, laser sights.',
    possibilitiesBangla: 'এআই ভিশন, গ্রাউন্ড ডিটেকশন এবং লেজার সাইট।',
    example: 'if is_colliding(): var obj = get_collider()'
  },
  {
    id: 'gpuparticles2d',
    name: 'GPUParticles2D',
    nameBangla: 'জিপিইউ পার্টিকেলস ২ডি',
    usage: 'High-performance particles rendered on GPU.',
    usageBangla: 'জিপিইউ-তে রেন্ডার হওয়া হাই-পারফরম্যান্স পার্টিকেল।',
    possibilities: 'Fire, smoke, explosions, magic effects.',
    possibilitiesBangla: 'আগুন, ধোঁয়া, বিস্ফোরণ এবং জাদুকরী ইফেক্ট।',
    example: 'emitting = true'
  },
  {
    id: 'canvaslayer',
    name: 'CanvasLayer',
    nameBangla: 'ক্যানভাস লেয়ার',
    usage: 'Draws UI elements on a separate layer that doesn\'t move with the camera.',
    usageBangla: 'ইউআই এলিমেন্টগুলোকে আলাদা লেয়ারে ড্র করে যা ক্যামেরার সাথে নড়ে না।',
    possibilities: 'HUD, health bars, pause menus, inventory.',
    possibilitiesBangla: 'HUD, হেলথ বার, পজ মেনু, ইনভেন্টরি।',
    example: '# Add UI nodes as children'
  },
  {
    id: 'texturerect',
    name: 'TextureRect',
    nameBangla: 'টেক্সচার রেকট (Control)',
    usage: 'UI node for displaying textures with scaling options.',
    usageBangla: 'স্কেলিং অপশন সহ টেক্সচার প্রদর্শনের জন্য ইউআই নোড।',
    possibilities: 'UI icons, background panels, portraits.',
    possibilitiesBangla: 'ইউআই আইকন, ব্যাকগ্রাউন্ড প্যানেল, পোর্ট্রেট।',
    example: 'expand_mode = TextureRect.EXPAND_IGNORE_SIZE'
  },
  {
    id: 'scrollcontainer',
    name: 'ScrollContainer',
    nameBangla: 'স্ক্রোল কন্টেইনার',
    usage: 'A container that provides scrollbars for its children.',
    usageBangla: 'একটি কন্টেইনার যা এর চাইল্ডগুলোর জন্য স্ক্রোলবার প্রদান করে।',
    possibilities: 'Inventory lists, long text, settings menus.',
    possibilitiesBangla: 'ইনভেন্টরি লিস্ট, দীর্ঘ টেক্সট, সেটিংস মেনু।',
    example: '# Add a VBoxContainer as child'
  },
  {
    id: 'visibleonscreennotifier2d',
    name: 'VisibleOnScreenNotifier2D',
    nameBangla: 'স্ক্রিন নোটিফায়ার',
    usage: 'Detects when a node enters or leaves the screen.',
    usageBangla: 'যখন কোনো নোড স্ক্রিনে প্রবেশ করে বা স্ক্রিন থেকে বের হয়ে যায় তখন তা সনাক্ত করে।',
    possibilities: 'Optimize by disabling off-screen enemies, auto-delete bullets.',
    possibilitiesBangla: 'স্ক্রিনের বাইরের শত্রুদের নিষ্ক্রিয় করা এবং বুলেট অটো-ডিলিট করা।',
    example: 'func _on_screen_exited(): queue_free()'
  },
  {
    id: 'path2d',
    name: 'Path2D & PathFollow2D',
    nameBangla: 'পাথ ২ডি এবং পাথ ফলো',
    usage: 'Define a path for nodes to follow.',
    usageBangla: 'নোডগুলোর অনুসরণের জন্য একটি পথ নির্ধারণ করে।',
    possibilities: 'Moving platforms, enemy patrols, guided projectiles.',
    possibilitiesBangla: 'চলন্ত প্ল্যাটফর্ম, শত্রুর টহল, নির্দেশিত প্রজেক্টাইল।',
    example: 'progress_ratio += speed * delta'
  },
  {
    id: 'staticbody2d',
    name: 'StaticBody2D',
    nameBangla: 'স্ট্যাটিক বডি ২ডি',
    usage: 'A physics body that doesn\'t move (walls, floors).',
    usageBangla: 'একটি ফিজিক্স বডি যা নড়ে না (দেয়াল, মেঝে)।',
    possibilities: 'Ground, walls, static obstacles.',
    possibilitiesBangla: 'মাটি, দেয়াল, স্থির বাধা।',
    example: '# Add CollisionShape2D as child'
  },
  {
    id: 'collisionshape2d',
    name: 'CollisionShape2D',
    nameBangla: 'কলিশন শেপ ২ডি',
    usage: 'Defines the shape of a physics body.',
    usageBangla: 'একটি ফিজিক্স বডির আকৃতি নির্ধারণ করে।',
    possibilities: 'Rectangles, circles, capsules for hitboxes.',
    possibilitiesBangla: 'হিটবক্সের জন্য আয়তক্ষেত্র, বৃত্ত, ক্যাপসুল।',
    example: 'shape = RectangleShape2D.new()'
  },
  {
    id: 'colorrect',
    name: 'ColorRect',
    nameBangla: 'কালার রেকট (Control)',
    usage: 'UI node that displays a solid color rectangle.',
    usageBangla: 'ইউআই নোড যা একটি সলিড রঙের আয়তক্ষেত্র প্রদর্শন করে।',
    possibilities: 'Backgrounds, simple UI panels, screen fades.',
    possibilitiesBangla: 'ব্যাকগ্রাউন্ড, সাধারণ ইউআই প্যানেল, স্ক্রিন ফেড।',
    example: 'color = Color.RED'
  },
  {
    id: 'progressbar',
    name: 'ProgressBar',
    nameBangla: 'প্রগ্রেস বার (Control)',
    usage: 'UI node for showing progress (health, loading).',
    usageBangla: 'প্রগতি দেখানোর জন্য ইউআই নোড (হেলথ, লোডিং)।',
    possibilities: 'Health bars, mana bars, loading screens.',
    possibilitiesBangla: 'হেলথ বার, মানা বার, লোডিং স্ক্রিন।',
    example: 'value = current_hp'
  },
  {
    id: 'line2d',
    name: 'Line2D',
    nameBangla: 'লাইন ২ডি',
    usage: 'Draws lines connecting multiple points.',
    usageBangla: 'একাধিক পয়েন্ট সংযোগকারী লাইন ড্র করে।',
    possibilities: 'Lasers, paths, drawing tools, grappling hooks.',
    possibilitiesBangla: 'লেজার, পথ, ড্রয়িং টুল, গ্র্যাপলিং হুক।',
    example: 'add_point(Vector2(0, 0))'
  },
  {
    id: 'node3d',
    name: 'Node3D',
    nameBangla: 'নোড ৩ডি',
    usage: 'Base node for all 3D objects.',
    usageBangla: 'সব ৩ডি অবজেক্টের জন্য বেস নোড।',
    possibilities: '3D characters, environment, lights.',
    possibilitiesBangla: '৩ডি ক্যারেক্টার, পরিবেশ এবং আলো।',
    example: 'position.z += 1.0'
  },
  {
    id: 'meshinstance3d',
    name: 'MeshInstance3D',
    nameBangla: 'মেশ ইন্সট্যান্স ৩ডি',
    usage: 'Displays a 3D mesh (model).',
    usageBangla: 'একটি ৩ডি মেশ বা মডেল প্রদর্শন করে।',
    possibilities: '3D models, cubes, spheres.',
    possibilitiesBangla: '৩ডি মডেল, কিউব, স্ফিয়ার।',
    example: 'mesh = BoxMesh.new()'
  },
  {
    id: 'camera3d',
    name: 'Camera3D',
    nameBangla: 'ক্যামেরা ৩ডি',
    usage: 'Controls the 3D view.',
    usageBangla: '৩ডি ভিউ নিয়ন্ত্রণ করে।',
    possibilities: 'First-person, third-person views.',
    possibilitiesBangla: 'ফার্স্ট-পারসন এবং থার্ড-পারসন ভিউ।',
    example: 'current = true'
  },
  {
    id: 'directionallight3d',
    name: 'DirectionalLight3D',
    nameBangla: 'ডিরেকশনাল লাইট ৩ডি',
    usage: 'Simulates sunlight.',
    usageBangla: 'সূর্যের আলোর মতো কাজ করে।',
    possibilities: 'Day/night cycles, global lighting.',
    possibilitiesBangla: 'দিন/রাত চক্র এবং গ্লোবাল লাইটিং।',
    example: 'light_energy = 1.0'
  },
  {
    id: 'worldenvironment',
    name: 'WorldEnvironment',
    nameBangla: 'ওয়ার্ল্ড এনভায়রনমেন্ট',
    usage: 'Controls global environment settings (Glow, Fog, Sky).',
    usageBangla: 'গ্লোবাল এনভায়রনমেন্ট সেটিংস (গ্লো, ফগ, স্কাই) নিয়ন্ত্রণ করে।',
    possibilities: 'Atmosphere, lighting effects.',
    possibilitiesBangla: 'আবহাওয়া এবং লাইটিং ইফেক্ট।',
    example: 'environment = Environment.new()'
  },
  {
    id: 'audiostreamplayer3d',
    name: 'AudioStreamPlayer3D',
    nameBangla: 'অডিও স্ট্রিম প্লেয়ার ৩ডি',
    usage: 'Plays audio with 3D spatial effects.',
    usageBangla: '৩ডি স্পেশিয়াল ইফেক্টসহ অডিও প্লে করে।',
    possibilities: 'Positional sound effects, 3D music.',
    possibilitiesBangla: 'পজিশনাল সাউন্ড ইফেক্ট, ৩ডি মিউজিক।',
    example: 'play()'
  },
  {
    id: 'gpuparticles3d',
    name: 'GPUParticles3D',
    nameBangla: 'জিপিইউ পার্টিকেলস ৩ডি',
    usage: 'High-performance 3D particle system.',
    usageBangla: 'উচ্চ-ক্ষমতাসম্পন্ন ৩ডি পার্টিকেল সিস্টেম।',
    possibilities: 'Fire, smoke, explosions, magic effects.',
    possibilitiesBangla: 'আগুন, ধোঁয়া, বিস্ফোরণ, ম্যাজিক ইফেক্ট।',
    example: 'emitting = true'
  },
  {
    id: 'subviewport',
    name: 'SubViewport',
    nameBangla: 'সাব ভিউপোর্ট',
    usage: 'Creates a separate rendering target.',
    usageBangla: 'একটি আলাদা রেন্ডারিং টার্গেট তৈরি করে।',
    possibilities: 'Mini-maps, split-screen, UI in 3D.',
    possibilitiesBangla: 'মিনি-ম্যাপ, স্প্লিট-স্ক্রিন, ৩ডি-তে ইউআই।',
    example: 'size = Vector2(256, 256)'
  },
  {
    id: 'decal',
    name: 'Decal',
    nameBangla: 'ডিকাল (3D)',
    usage: 'Projects a texture onto 3D geometry.',
    usageBangla: '৩ডি জিওমেট্রির ওপর টেক্সচার প্রোজেক্ট করে।',
    possibilities: 'Bullet holes, blood splatters, posters.',
    possibilitiesBangla: 'বুলেট হোল, ব্লাড স্প্ল্যাটার, পোস্টার।',
    example: 'texture_albedo = load("res://icon.png")'
  },
  {
    id: 'fogvolume',
    name: 'FogVolume',
    nameBangla: 'ফগ ভলিউম (3D)',
    usage: 'Adds localized volumetric fog.',
    usageBangla: 'নির্দিষ্ট স্থানে ভলিউমেট্রিক ফগ যোগ করে।',
    possibilities: 'Mist, dense fog, atmospheric effects.',
    possibilitiesBangla: 'কুয়াশা, ঘন ফগ, আবহাওয়া ইফেক্ট।',
    example: 'shape = FogVolume.SHAPE_BOX'
  }
];
