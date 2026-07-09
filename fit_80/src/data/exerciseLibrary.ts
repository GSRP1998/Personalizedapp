export interface Exercise {
  id: string;
  name: string;
  category: 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps' | 'legs' | 'core' | 'pelvic_tilt' | 'warmup' | 'stretching' | 'cooldown';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string;
  musclesPrimary: string[];
  musclesSecondary: string[];
  instructions: string[];
  correctForm: {
    posture: string;
    startingPosition: string;
    endingPosition: string;
    grip?: string;
    feet?: string;
    machine?: string;
    breathing: string;
  };
  incorrectForm: {
    mistakes: string[];
  };
  trainerTips: string;
  progressiveOverload?: string;
  isStrength?: boolean;
  isHiit?: boolean;
  defaultSets?: number;
  defaultReps?: number;
  defaultDuration?: number; // seconds (for HIIT)
}

export const EXERCISE_LIBRARY: Exercise[] = [
  // 1. STRENGTH EXERCISES
  {
    id: 'leg_extension',
    name: 'Leg Extension',
    category: 'legs',
    difficulty: 'Beginner',
    equipment: 'Leg Extension Machine',
    musclesPrimary: ['Quadriceps'],
    musclesSecondary: ['Knee joint extensors'],
    instructions: [
      'Sit on the machine with your back flat against the backrest pad.',
      'Adjust the shin pad so it rests on the lower shin, just above your ankles. Adjust the knee pivot point.',
      'Grasp the handles on the side of the seat to anchor your upper body.',
      'Exhale and extend your knees fully, pushing the pad upwards until your legs are straight but not locked.',
      'Pause at the peak for a split second, feeling the contraction in your thighs.',
      'Inhale and slowly lower the weight back to the starting position.'
    ],
    correctForm: {
      posture: 'Back completely flush against the backrest pad, hips anchored down firmly to the seat.',
      startingPosition: 'Knees bent at 90 degrees, shin pad resting just above the ankles. Knees aligned with the machine\'s pivot joint.',
      endingPosition: 'Legs fully extended, quadriceps contracted, torso remains upright and still.',
      grip: 'Firm grasp on side handles to pull hips down, preventing butt rising off the seat.',
      feet: 'Flexed toes (pointing straight up or slightly outwards) to keep tension even across the shins.',
      machine: 'Backrest adjusted so knee joint aligns directly with the red pivot axle of the machine.',
      breathing: 'Exhale while pushing weight up; inhale while lowering weight down under control.'
    },
    incorrectForm: {
      mistakes: [
        'Swinging the hips or lifting the butt off the seat to gain momentum.',
        'Slamming the weights at the bottom (no control).',
        'Hyperextending or locking out knees violently at the peak.'
      ]
    },
    trainerTips: 'Focus on a 2-second concentric (upward) and a 3-second eccentric (downward) movement. Pull down hard on the handles to maximize quad isolation.',
    progressiveOverload: 'Increase weight by 2.5kg once you can easily complete 3 sets of 12 reps with perfect form.',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 12
  },
  {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift',
    category: 'legs',
    difficulty: 'Intermediate',
    equipment: 'Barbell or Dumbbells',
    musclesPrimary: ['Hamstrings', 'Gluteus Maximus'],
    musclesSecondary: ['Erector Spinae (Lower Back)', 'Forearms/Grip'],
    instructions: [
      'Stand with feet hip-width apart, holding a barbell in front of your thighs.',
      'Brace your core, squeeze your shoulder blades, and keep a soft bend in your knees.',
      'Hinge at your hips, pushing your butt straight back while keeping the bar in contact with your legs.',
      'Lower the bar until you feel a deep stretch in your hamstrings, keeping your back flat.',
      'Drive through your heels and push your hips forward to return to standing. Squeeze glutes at the top.'
    ],
    correctForm: {
      posture: 'Flat spine, shoulder blades packed (retracted), head in a neutral line with the spine.',
      startingPosition: 'Standing tall, bar resting against thighs, hands shoulder-width apart.',
      endingPosition: 'Hips pushed back, torso almost parallel to floor, bar resting near shins. Knees soft (15-20 deg bend).',
      grip: 'Pronated grip (palms down) shoulder-width apart, or mixed grip if weight is heavy.',
      feet: 'Hip-width apart, toes pointing straight forward, weight distributed in heels and mid-foot.',
      breathing: 'Inhale on the way down while stretching the hamstrings; exhale as you drive hips forward.'
    },
    incorrectForm: {
      mistakes: [
        'Rounding the lower or upper back (extreme injury risk).',
        'Letting the bar drift away from the shins/thighs.',
        'Squatting the weight down rather than hinging at the hips.'
      ]
    },
    trainerTips: 'Think about trying to close a door behind you with your butt. Do not lower the bar further if your back starts to round.',
    progressiveOverload: 'Slowly increase the load or increase the time under tension (4-second lowering phase).',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 10
  },
  {
    id: 'bench_press',
    name: 'Bench Press',
    category: 'chest',
    difficulty: 'Intermediate',
    equipment: 'Flat Bench & Barbell',
    musclesPrimary: ['Pectoralis Major (Chest)'],
    musclesSecondary: ['Anterior Deltoids (Shoulders)', 'Triceps Brachii'],
    instructions: [
      'Lie flat on the bench, feet flat on the floor. Arch lower back slightly, shoulder blades retracted.',
      'Grip the bar slightly wider than shoulder-width, unpack the bar, and hold it directly over your chest.',
      'Lower the bar slowly to your lower chest/sternum, keeping elbows tucked at 45 degrees.',
      'Push the bar back up in a slight arc until arms are locked out. Exhale at the top.'
    ],
    correctForm: {
      posture: 'Shoulder blades pinched together, chest puffed up, slight natural arch in lower back.',
      startingPosition: 'Arms extended holding bar directly over the shoulder joints.',
      endingPosition: 'Bar lightly touching the mid-chest/sternum area. Elbows angled down at 45 degrees.',
      grip: 'Full overhand grip with thumb wrapped around the bar, wrists straight.',
      feet: 'Planted firmly on the floor, tucked back slightly to drive leg drive.',
      breathing: 'Inhale as you lower the bar to your chest; exhale powerfully as you press the bar up.'
    },
    incorrectForm: {
      mistakes: [
        'Flaring elbows out to 90 degrees (damages rotator cuffs).',
        'Bouncing the barbell off the chest.',
        'Lifting the butt or hips off the bench during the press.'
      ]
    },
    trainerTips: 'Screw your hands into the bar to automatically tuck your elbows and engage the lats for a stable pressing platform.',
    progressiveOverload: 'Increase weight or add a temporary pause at the chest to build power.',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 10
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    category: 'back',
    difficulty: 'Beginner',
    equipment: 'Lat Pulldown Machine',
    musclesPrimary: ['Latissimus Dorsi (Lats)'],
    musclesSecondary: ['Biceps', 'Rhomboids', 'Rear Deltoids'],
    instructions: [
      'Sit on the machine and adjust the knee pad to snuggly anchor your thighs.',
      'Grip the bar wide. Pull your shoulder blades down and back before starting.',
      'Lean back very slightly (10-15 degrees), exhale, and pull the bar down to your upper chest.',
      'Drive your elbows down and back, squeezing your lats at the bottom.',
      'Slowly return the bar to the start position, allowing a full stretch in your armpits.'
    ],
    correctForm: {
      posture: 'Upright chest, slight lean back, shoulder blades depressed throughout the range.',
      startingPosition: 'Arms fully extended, holding the bar with a wide grip, shoulders relaxed up.',
      endingPosition: 'Bar pulled down to collarbone level, elbows tucked down towards rib cage.',
      grip: 'Overhand wide grip, slightly wider than shoulder-width. Use hook grip with thumb over if forearms fatigue.',
      feet: 'Flat on the floor, knees locked under the padded rollers.',
      breathing: 'Exhale while pulling the bar down; inhale as you extend your arms back up.'
    },
    incorrectForm: {
      mistakes: [
        'Pulling the bar behind the neck (dangerous neck strain).',
        'Leaning back excessively and using body momentum to pull.',
        'Not pulling the bar all the way to the upper chest.'
      ]
    },
    trainerTips: 'Pull with your elbows, not your hands. Imagine you are driving your elbows into your back pockets.',
    progressiveOverload: 'Slow down the eccentric release to 3-4 seconds, or increase weight by 5kg.',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 12
  },
  {
    id: 'seated_cable_row',
    name: 'Seated Cable Row',
    category: 'back',
    difficulty: 'Beginner',
    equipment: 'Cable Row Machine',
    musclesPrimary: ['Rhomboids', 'Mid-Trapezius', 'Lats'],
    musclesSecondary: ['Biceps', 'Rear Deltoids', 'Erector Spinae'],
    instructions: [
      'Sit on the bench with feet on the platforms, knees slightly bent.',
      'Grip the double-D attachment, sit tall, and push yourself back to extend your arms.',
      'Keep your torso upright, pull the handles toward your lower belly/belly button.',
      'Squeeze your shoulder blades together at the peak contraction.',
      'Extend your arms forward under control, letting your back stretch.'
    ],
    correctForm: {
      posture: 'Chest tall, shoulders down, spine neutral, torso stationary (avoid rocking).',
      startingPosition: 'Arms extended forward, torso vertical, knees soft.',
      endingPosition: 'Attachment pulled to lower chest/abdominal area, shoulder blades pinched.',
      grip: 'Neutral close grip (palms facing each other) using V-bar handle.',
      feet: 'Resting flat on the footrests, knees slightly bent to protect the lower back.',
      breathing: 'Exhale as you pull the handles; inhale as you slowly return to the start.'
    },
    incorrectForm: {
      mistakes: [
        'Leaning forward and backward (rocking) to move the weight.',
        'Rounding the lower back when starting or finishing.',
        'Shrugging the shoulders up toward the ears.'
      ]
    },
    trainerTips: 'Keep your elbows close to your ribs as you pull. Squeeze your shoulder blades for a full 1-second count.',
    progressiveOverload: 'Focus on pause-reps (1-second pause at chest) or increase weight.',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 12
  },
  {
    id: 'shoulder_press',
    name: 'Shoulder Press',
    category: 'shoulders',
    difficulty: 'Intermediate',
    equipment: 'Barbell or Dumbbells',
    musclesPrimary: ['Anterior & Lateral Deltoids'],
    musclesSecondary: ['Triceps Brachii', 'Upper Trapezius', 'Core'],
    instructions: [
      'Sit on an upright bench or stand. Hold dumbbells at shoulder height, palms facing forward.',
      'Keep your core braced and press the dumbbells straight up overhead.',
      'Lock out your arms at the top, keeping your head neutral.',
      'Lower the dumbbells slowly back to shoulder height.'
    ],
    correctForm: {
      posture: 'Torso vertical, spine braced. If seated, back flat against backrest. No arching lower back.',
      startingPosition: 'Weights at collarbone height, elbows tucked slightly forward (not flared).',
      endingPosition: 'Arms fully vertical over shoulders, head pushed slightly forward under the weights.',
      grip: 'Pronated grip (palms facing away), wrists stacked vertically over the elbows.',
      feet: 'Flat on floor, hip-width apart to provide a stable base.',
      breathing: 'Exhale as you press the weights up; inhale as you lower them down.'
    },
    incorrectForm: {
      mistakes: [
        'Excessively arching the lower back to press heavy weight.',
        'Letting the elbows flare completely out to the side.',
        'Only doing half-reps (stopping at ear level).'
      ]
    },
    trainerTips: 'Ensure your wrists remain stacked directly above your elbows. Lower the weights fully to chin-level for a full range of motion.',
    progressiveOverload: 'Add repetitions (up to 12) before increasing the weight of the dumbbells.',
    isStrength: true,
    defaultSets: 3,
    defaultReps: 12
  },
  {
    id: 'biceps_curl',
    name: 'Biceps Curl',
    category: 'biceps',
    difficulty: 'Beginner',
    equipment: 'Dumbbells or Barbell',
    musclesPrimary: ['Biceps Brachii'],
    musclesSecondary: ['Brachialis', 'Brachioradialis (Forearm)'],
    instructions: [
      'Stand tall with dumbbells in hand at your sides, palms facing forward.',
      'Keep your elbows tucked close to your ribs.',
      'Squeeze your biceps and curl the weights up to shoulder height, keeping upper arms still.',
      'Squeeze the biceps at the peak, then slowly lower the weights to full extension.'
    ],
    correctForm: {
      posture: 'Tall posture, shoulders retracted, core braced. Static torso.',
      startingPosition: 'Dumbbells at sides, elbows extended, palms forward.',
      endingPosition: 'Dumbbells near chest level, elbow fully bent but stationary at rib level.',
      grip: 'Supinated grip (palms up) for maximum biceps contraction.',
      feet: 'Shoulder-width apart, knees slightly unlocked.',
      breathing: 'Exhale as you curl the dumbbells; inhale as you lower them down.'
    },
    incorrectForm: {
      mistakes: [
        'Swinging the torso or using momentum to lift the weights.',
        'Elbows drifting forward (uses front delts instead of biceps).',
        'Not extending the arms fully at the bottom.'
      ]
    },
    trainerTips: 'Keep your elbows glued to your sides. Squeeze your pinky fingers inward at the top to highlight the biceps peak.',
    progressiveOverload: 'Use slow negatives (4 seconds down) or swap to a barbell to overload.',
    isStrength: true,
    defaultSets: 2,
    defaultReps: 12
  },
  {
    id: 'triceps_pushdown',
    name: 'Triceps Pushdown',
    category: 'triceps',
    difficulty: 'Beginner',
    equipment: 'Cable Machine & Rope/Bar',
    musclesPrimary: ['Triceps Brachii (All 3 heads)'],
    musclesSecondary: ['Anterior Deltoid', 'Core stability'],
    instructions: [
      'Face the cable machine. Grip the rope/bar at chest height, elbows tucked at sides.',
      'Lean forward slightly at the hips, brace your core.',
      'Extend your elbows, pushing the attachment down until your arms are fully straight.',
      'Split the rope at the bottom to maximize contraction. Squeeze triceps.',
      'Slowly return the attachment to chest height, keeping elbows pinned.'
    ],
    correctForm: {
      posture: 'Slight hinge at hips, chest out, shoulders held down and back.',
      startingPosition: 'Elbows bent at 90-100 degrees, pinned to the sides of the ribcage.',
      endingPosition: 'Arms completely locked out at the bottom, hands pointing down.',
      grip: 'Neutral grip on rope, pushing down with the sides of the hands.',
      feet: 'Staggered stance or hip-width stance for solid balance.',
      breathing: 'Exhale as you press down; inhale as you slowly return to the starting position.'
    },
    incorrectForm: {
      mistakes: [
        'Elbows flaring out to the sides or moving forward/backward.',
        'Using bodyweight (leaning over the bar) to push the weight down.',
        'Letting the weight rise too fast without resisting.'
      ]
    },
    trainerTips: 'Keep your upper arms completely frozen. Only your forearms should move.',
    progressiveOverload: 'Add a 2-second hold at the bottom of each repetition to maximize muscle fatigue.',
    isStrength: true,
    defaultSets: 2,
    defaultReps: 12
  },

  // 2. HIIT EXERCISES
  {
    id: 'jumping_jacks',
    name: 'Jumping Jacks',
    category: 'warmup',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Cardiovascular System', 'Calves', 'Shoulders'],
    musclesSecondary: ['Glutes', 'Core'],
    instructions: [
      'Stand with feet together and arms at your sides.',
      'Jump up, spreading your feet wider than shoulder-width, while swinging your arms out and overhead.',
      'Jump again to bring your feet back together and lower your arms to your sides.',
      'Repeat in a continuous, rhythmic motion.'
    ],
    correctForm: {
      posture: 'Torso upright, eyes forward, landing softly on the balls of the feet.',
      startingPosition: 'Feet together, hands touching outer thighs.',
      endingPosition: 'Feet wide, hands meeting overhead, knees slightly bent.',
      breathing: 'Maintain a steady, rhythmic breathing pattern matching your jumps.'
    },
    incorrectForm: {
      mistakes: [
        'Landing flat-footed or on heels (high knee/joint impact).',
        'Stiff legs (causes joint strain).',
        'Not reaching arms all the way overhead.'
      ]
    },
    trainerTips: 'Keep your knees slightly bent to absorb impact. Speed up the jumps to increase your heart rate.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'mountain_climbers',
    name: 'Mountain Climbers',
    category: 'core',
    difficulty: 'Intermediate',
    equipment: 'Bodyweight',
    musclesPrimary: ['Rectus Abdominis (Abs)', 'Hip Flexors', 'Shoulders'],
    musclesSecondary: ['Triceps', 'Quadriceps', 'Glutes'],
    instructions: [
      'Start in a high plank position, hands under shoulders, core tight, body in a straight line.',
      'Pull your right knee in toward your chest as far as possible.',
      'Switch legs quickly, extending the right leg back while pulling the left knee into your chest.',
      'Continue alternating legs at a fast, running-like pace.'
    ],
    correctForm: {
      posture: 'Shoulders stacked directly over wrists, hips aligned with shoulders, flat back.',
      startingPosition: 'High plank position, solid core support.',
      endingPosition: 'One knee driving toward chest, other leg straight. Switch rapidly.',
      breathing: 'Exhale as you drive the knee forward; keep breathing rapid and steady.'
    },
    incorrectForm: {
      mistakes: [
        'Poking the butt high in the air.',
        'Bouncing the hips up and down.',
        'Sagging the lower back toward the floor.'
      ]
    },
    trainerTips: 'Keep your core braced as if about to be punched. This keeps your spine neutral and stabilizes your hips.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'high_knees',
    name: 'High Knees',
    category: 'warmup',
    difficulty: 'Intermediate',
    equipment: 'Bodyweight',
    musclesPrimary: ['Cardiovascular System', 'Quadriceps', 'Hip Flexors'],
    musclesSecondary: ['Calves', 'Core', 'Glutes'],
    instructions: [
      'Stand tall with feet hip-width apart.',
      'Drive your right knee up toward your chest while swinging your left arm forward.',
      'Quickly place the right foot down and drive the left knee up, swinging the right arm forward.',
      'Run in place, driving knees high and pumping arms rhythmically.'
    ],
    correctForm: {
      posture: 'Chest up, torso slightly leaning forward (not backward), core braced.',
      startingPosition: 'Standing tall, arms bent at 90 degrees.',
      endingPosition: 'Knees driving up to at least hip height (90-degree angle).',
      breathing: 'Short, sharp breaths in through the nose and out through the mouth.'
    },
    incorrectForm: {
      mistakes: [
        'Leaning back excessively to lift knees.',
        'Not lifting knees high enough (should reach hip level).',
        'Landing heavily on the heels.'
      ]
    },
    trainerTips: 'Place your hands out palm-down at hip level and try to tap your knees against your hands on each rep.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'reverse_crunch',
    name: 'Reverse Crunch',
    category: 'core',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Lower Rectus Abdominis'],
    musclesSecondary: ['Obliques', 'Hip Flexors'],
    instructions: [
      'Lie on your back, arms at your sides, knees bent at 90 degrees, feet off the floor.',
      'Contract your lower abs, curl your hips off the floor, pulling your knees toward your chest.',
      'Lift your butt and lower back slightly, pausing at the peak.',
      'Slowly lower your hips back to the floor, returning knees to a 90-degree position.'
    ],
    correctForm: {
      posture: 'Flat lower back before starting, neck relaxed, arms flat on floor for stabilization.',
      startingPosition: 'Knees bent 90 degrees directly above the hips.',
      endingPosition: 'Tailbone and lower back curled off the floor, knees near chest. Squeeze abs.',
      breathing: 'Exhale on the curl up; inhale as you slowly return to the starting position.'
    },
    incorrectForm: {
      mistakes: [
        'Using leg momentum (swinging legs) to lift the hips.',
        'Dropping the hips down fast without core resistance.',
        'Pressing excessively hard with the arms to lift the lower body.'
      ]
    },
    trainerTips: 'Think of curling your pelvis up towards your ribs, rather than just pulling your knees to your head.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'dead_bug',
    name: 'Dead Bug',
    category: 'core',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Transverse Abdominis (Deep Core)', 'Rectus Abdominis'],
    musclesSecondary: ['Lower Back', 'Shoulders', 'Hip Flexors'],
    instructions: [
      'Lie on your back, arms pointing straight up, knees bent at 90 degrees (tabletop position).',
      'Press your lower back firmly into the floor (posterior pelvic tilt).',
      'Slowly lower your right arm overhead while extending your left leg straight out, just above the floor.',
      'Brace your core and pull both back to the starting tabletop position.',
      'Repeat with your left arm and right leg, alternating sides.'
    ],
    correctForm: {
      posture: 'Lower back pinned to the floor (zero gap between back and floor). Head and neck relaxed.',
      startingPosition: 'Tabletop position: knees at 90 degrees above hips, arms straight up pointing to ceiling.',
      endingPosition: 'Opposite arm and leg extended straight out, floating 2 inches off floor. Core locked.',
      breathing: 'Exhale fully as you extend the arm and leg; inhale as you return to tabletop.'
    },
    incorrectForm: {
      mistakes: [
        'Letting the lower back arch/lift off the floor (loses core tension and strains lower back).',
        'Moving both legs/arms at the same time or losing coordination.',
        'Speeding through the reps (slower is better).'
      ]
    },
    trainerTips: 'This is the gold standard for fixing Anterior Pelvic Tilt. Keep the lower back glued to the floor at all times.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'glute_bridge',
    name: 'Glute Bridge',
    category: 'pelvic_tilt',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Gluteus Maximus', 'Hamstrings'],
    musclesSecondary: ['Erector Spinae', 'Transverse Abdominis'],
    instructions: [
      'Lie on your back, knees bent, feet flat on the floor hip-width apart.',
      'Tuck your tailbone to flatten your lower back against the floor.',
      'Drive through your heels, press your hips up, squeezing your glutes hard at the top.',
      'Hold the top position for 2 seconds, maintaining a straight line from knees to shoulders.',
      'Slowly lower your hips back to the starting position.'
    ],
    correctForm: {
      posture: 'Posterior pelvic tilt at the bottom, neutral spine at the top. Avoid hyper-arching lower back.',
      startingPosition: 'Back flat, knees bent, feet flat close to glutes.',
      endingPosition: 'Hips elevated, knees-hips-shoulders aligned. Glutes actively squeezed.',
      feet: 'Planted firmly, hip-width apart. Push primarily through the heels.',
      breathing: 'Exhale as you press hips up; inhale as you lower down.'
    },
    incorrectForm: {
      mistakes: [
        'Pushing hips too high by arching the lower back (creates back pain).',
        'Not squeezing the glutes at the top.',
        'Letting the knees flare outward or collapse inward.'
      ]
    },
    trainerTips: 'To activate glutes and correct pelvic tilt, pull your belly button to your spine and squeeze your butt before lifting.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'bird_dog',
    name: 'Bird Dog',
    category: 'pelvic_tilt',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Erector Spinae (Back)', 'Glutes', 'Core stability'],
    musclesSecondary: ['Hamstrings', 'Shoulders'],
    instructions: [
      'Start on your hands and knees in a tabletop position, wrists under shoulders, knees under hips.',
      'Brace your core, keeping your spine and hips neutral.',
      'Slowly extend your right arm straight forward and left leg straight backward.',
      'Keep your hips level (do not tilt). Hold for 2 seconds.',
      'Return to tabletop and switch to left arm and right leg.'
    ],
    correctForm: {
      posture: 'Back flat like a table, head neutral looking down, hips square to the floor.',
      startingPosition: 'Quadruped stance: hands under shoulders, knees under hips.',
      endingPosition: 'Extended arm and opposite leg form a straight line parallel to the floor.',
      breathing: 'Exhale on extension; inhale on return to quadruped.'
    },
    incorrectForm: {
      mistakes: [
        'Arching the lower back or lifting the leg too high.',
        'Tilting the hips or letting the torso sway side-to-side.',
        'Looking forward or hyperextending the neck.'
      ]
    },
    trainerTips: 'Imagine you have a glass of water resting on your lower back. Do not let it spill. Focus on length, not height.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'side_plank',
    name: 'Side Plank',
    category: 'core',
    difficulty: 'Intermediate',
    equipment: 'Bodyweight',
    musclesPrimary: ['Obliques (Side Abs)', 'Transverse Abdominis'],
    musclesSecondary: ['Gluteus Medius', 'Shoulder stabilizers'],
    instructions: [
      'Lie on your side with your legs straight. Prop your upper body up on your forearm, elbow under shoulder.',
      'Stack your feet or stagger them. Brace your core.',
      'Lift your hips off the floor, forming a straight diagonal line from head to heels.',
      'Hold the position without letting your hips sag.',
      'Switch sides after the round.'
    ],
    correctForm: {
      posture: 'Shoulder stacked directly over elbow, head-spine-hips-feet aligned. Upright chest.',
      startingPosition: 'Lying on side, elbow bent 90 degrees under shoulder.',
      endingPosition: 'Hips high, neck neutral, obliques contracted. Core locked.',
      breathing: 'Maintain steady, shallow breathing throughout the hold.'
    },
    incorrectForm: {
      mistakes: [
        'Letting the hips sag toward the floor.',
        'Rolling the chest forward or backward (torso should be perpendicular to floor).',
        'Placing elbow too far forward, creating shoulder strain.'
      ]
    },
    trainerTips: 'Push your elbow actively into the floor to lift your ribcage and stabilize the shoulder joint.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'front_plank',
    name: 'Front Plank',
    category: 'core',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Rectus Abdominis', 'Transverse Abdominis'],
    musclesSecondary: ['Shoulders', 'Glutes', 'Quadriceps'],
    instructions: [
      'Place forearms on the floor, elbows aligned under shoulders, hands flat or clasped.',
      'Extend legs back, toes tucked. Lift knees and hips to form a straight line.',
      'Brace your core, squeeze your glutes, and tuck your tailbone slightly (posterior tilt).',
      'Hold the position, keeping your head neutral.'
    ],
    correctForm: {
      posture: 'Flat back, shoulder blades spread (protracted), tailbone tucked. Do not let hips sag.',
      startingPosition: 'Forearms and toes on floor supporting bodyweight.',
      endingPosition: 'Rigid body line from head to heels. Active core tension.',
      breathing: 'Deep, controlled breaths. Do not hold your breath.'
    },
    incorrectForm: {
      mistakes: [
        'Sagging hips (strains lower back).',
        'Poking the butt high in the air (reduces core work).',
        'Looking forward, hyperextending the neck.'
      ]
    },
    trainerTips: 'Pull your elbows toward your toes and toes toward your elbows actively to maximize core tension.',
    isHiit: true,
    defaultDuration: 30
  },
  {
    id: 'hip_flexor_stretch',
    name: 'Hip Flexor Stretch',
    category: 'stretching',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Iliopsoas (Hip Flexors)', 'Rectus Femoris'],
    musclesSecondary: ['Core stability'],
    instructions: [
      'Kneel on your right knee, left foot flat in front, knee at 90 degrees.',
      'Tuck your tailbone (posterior pelvic tilt) and squeeze your right glute.',
      'Gently shift your weight forward until you feel a deep stretch in the front of your right hip.',
      'Keep your chest tall and upright. Do not arch your lower back.',
      'Hold for 30 seconds, then switch legs.'
    ],
    correctForm: {
      posture: 'Torso completely vertical, tailbone tucked under, hands on front thigh.',
      startingPosition: 'Half-kneeling stance, 90-90 angles at both knees.',
      endingPosition: 'Slight forward lean with glute squeezed, feeling hip flexor opening.',
      breathing: 'Slow, deep breaths. Relax deeper into the stretch with each exhalation.'
    },
    incorrectForm: {
      mistakes: [
        'Leaning forward excessively by arching the lower back.',
        'Not squeezing the glute of the trailing leg (glute squeeze triggers reciprocal inhibition, relaxing the hip flexor).',
        'Knee of front leg extending past the toes.'
      ]
    },
    trainerTips: 'Essential stretch for correcting Anterior Pelvic Tilt. Squeezing the glute of the kneeling side is key to releasing the hip flexor.',
    isHiit: true,
    defaultDuration: 30
  },

  // 3. ADDITIONAL EXERCISES FOR LIBRARY (PELVIC TILT, WARMUP, COOLDOWN, CHEST, BACK, CORE, ETC)
  {
    id: 'chest_fly',
    name: 'Dumbbell Chest Fly',
    category: 'chest',
    difficulty: 'Beginner',
    equipment: 'Flat Bench & Dumbbells',
    musclesPrimary: ['Pectoralis Major'],
    musclesSecondary: ['Anterior Deltoids'],
    instructions: [
      'Lie flat on a bench, dumbbells over chest, palms facing each other.',
      'Lower weights in a wide arc until chest stretch is felt, elbows slightly bent.',
      'Squeeze chest to return weights back to starting position.'
    ],
    correctForm: {
      posture: 'Back flat, shoulder blades pinched, soft bend in elbows.',
      startingPosition: 'Dumbbells together above chest.',
      endingPosition: 'Dumbbells out at side, parallel to bench level.',
      breathing: 'Inhale down, exhale up.'
    },
    incorrectForm: {
      mistakes: ['Bending elbows too much (making it a press)', 'Lowering weights too deep, straining shoulders']
    },
    trainerTips: 'Imagine you are hugging a large tree.'
  },
  {
    id: 'superman',
    name: 'Superman',
    category: 'back',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Erector Spinae', 'Glutes'],
    musclesSecondary: ['Hamstrings', 'Upper Back'],
    instructions: [
      'Lie face down on the floor, arms extended overhead and legs straight.',
      'Exhale and lift your arms, chest, and legs off the floor simultaneously.',
      'Hold for 2 seconds, squeeze your back muscles, then lower under control.'
    ],
    correctForm: {
      posture: 'Neutral neck (look down at floor), limbs straight.',
      startingPosition: 'Lying flat on stomach.',
      endingPosition: 'Chest and thighs elevated, limbs floating.',
      breathing: 'Exhale as you lift; inhale as you lower.'
    },
    incorrectForm: {
      mistakes: ['Cranking the neck up', 'Bending the knees to lift legs']
    },
    trainerTips: 'Focus on lifting your chest and thighs off the floor, not just hands and feet.'
  },
  {
    id: 'lateral_raise',
    name: 'Lateral Raise',
    category: 'shoulders',
    difficulty: 'Beginner',
    equipment: 'Dumbbells',
    musclesPrimary: ['Lateral Deltoids (Side Shoulders)'],
    musclesSecondary: ['Anterior Deltoids', 'Trapezius'],
    instructions: [
      'Stand tall, dumbbells at sides. Raise weights out to sides with a slight elbow bend.',
      'Lift until arms are parallel to the floor, hands level with shoulders.',
      'Lower dumbbells slowly to the starting position.'
    ],
    correctForm: {
      posture: 'Torso still, slight hinge forward, shoulders back.',
      startingPosition: 'Dumbbells at sides, palms facing inward.',
      endingPosition: 'Arms extended to sides, hands at shoulder height, pinky finger tilted slightly up.',
      breathing: 'Exhale up, inhale down.'
    },
    incorrectForm: {
      mistakes: ['Swinging weights using hips', 'Shrugging shoulders to lift weight']
    },
    trainerTips: 'Lead with your elbows and imagine pouring out two pitchers of water at the top.'
  },
  {
    id: 'cobra_stretch',
    name: 'Cobra Stretch',
    category: 'stretching',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Rectus Abdominis (Abs)'],
    musclesSecondary: ['Lower Back', 'Chest'],
    instructions: [
      'Lie face down. Place hands under shoulders, elbows tucked.',
      'Press through hands to lift chest, keeping hips on the floor.',
      'Look forward, stretching the abdomen, holding for 20-30 seconds.'
    ],
    correctForm: {
      posture: 'Shoulders down (away from ears), hips flat on floor.',
      startingPosition: 'Lying flat on stomach.',
      endingPosition: 'Upper body raised, hips grounded, abdominal stretch.',
      breathing: 'Deep, slow belly breaths.'
    },
    incorrectForm: {
      mistakes: ['Shrugging shoulders up', 'Hips lifting off the floor']
    },
    trainerTips: 'Keep your glutes relaxed to avoid straining the lower back.'
  },
  {
    id: 'cat_cow',
    name: 'Cat Cow Stretch',
    category: 'warmup',
    difficulty: 'Beginner',
    equipment: 'Bodyweight',
    musclesPrimary: ['Spinal Erectors', 'Core'],
    musclesSecondary: ['Neck', 'Shoulders'],
    instructions: [
      'Start on hands and knees. Inhale, arch your back, look up (Cow).',
      'Exhale, round your spine, tuck chin to chest, pull belly in (Cat).',
      'Move fluidly between positions for 10-12 repetitions.'
    ],
    correctForm: {
      posture: 'Spinal articulation, hands under shoulders, knees under hips.',
      startingPosition: 'Tabletop flat spine.',
      endingPosition: 'Arched back/lifted head (Cow) followed by rounded back/tucked head (Cat).',
      breathing: 'Inhale on Cow, exhale on Cat.'
    },
    incorrectForm: {
      mistakes: ['Moving too fast', 'Locking out elbows']
    },
    trainerTips: 'Initiate the movement from your tailbone, letting the ripple move up your spine.'
  }
];
