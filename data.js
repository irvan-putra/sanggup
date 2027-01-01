// Skill content for the sanggup prototype.
// All 25 tracks have starter paths (merges applied). Each path states its own limits.
window.SANGGUP_TRACKS = [
  {
    id: "cooking", short: "Cooking", icon: '<path d="M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z M2 11h20 M9 7c0-2 2-1 2-3 M14 7c0-2 2-1 2-3"/>',
    title: "Cooking",
    tagline: "From your first dish to a full meal",
    status: "prototype",
    note:
      "General home-cooking education, not professional culinary or food-safety training. It does not certify anything. Follow official food-safety guidance such as WHO's Five keys to safer food, and get hands-on help whenever tools or heat are new to you.",
    sources: [
      { label: "WHO: Five keys to safer food", url: "https://www.who.int/activities/promoting-safe-food-handling" },      { label: "USDA FSIS: Leftovers and food safety", url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety" },

    ],
    more: {
      lead: "The dishes behind these stages are in",
      items: [
        { label: "masak, the recipe boxes", url: "https://vanipy.com/masak/", note: "each dish with portions you can drag, its own food-safety notes, and the leftovers reference" },
      ],
    },
    stages: [
      {
        id: "c1",
        kind: "practice",
        title: "Set up before you cook",
        lesson:
          "Mise en place: read the whole recipe first, then put every ingredient and tool on the counter before any heat goes on. For this demo, choose a familiar recipe and get hands-on help if the tools or heat are new to you.",
        practice:
          "Cook one simple dish end to end: a fried egg, tumis kangkung, or aglio e olio. Clean up as you go.",
        tools: [
          { label: "masak: tumis kangkung", url: "https://vanipy.com/masak/tumis-kangkung/" },
          { label: "masak: spaghetti aglio e olio", url: "https://vanipy.com/masak/aglio-e-olio/" },
        ],
        toolsNote:
          "Two of the three dishes are written out with portions you can change; a fried egg needs no recipe.",
      },
      {
        id: "c2",
        kind: "practice",
        title: "Knife and heat basics",
        lesson:
          "Ask an experienced cook to demonstrate safe knife handling and stove use in person before trying them. Follow your recipe and equipment instructions; a short lesson is not a substitute for supervision.",
        practice:
          "Cut an onion and two vegetables into even pieces, then cook them and notice the difference even sizing makes.",
        tools: [
          { label: "masak: telur dadar", url: "https://vanipy.com/masak/telur-dadar/", note: "an omelette that is all knife work and heat control: thin, even slices, and a low flame until the top sets" },
        ],
        toolsNote:
          "The dish is the practice, not a side note: slice the aromatics as thin as the page asks and keep the heat low enough that nothing browns before the middle sets.",
      },
      {
        id: "c3",
        kind: "milestone",
        title: "Milestone: rice and a stir-fry",
        lesson:
          "Rice is timing and ratios, not talent. A stir-fry is heat, order, and not crowding the pan. Together they are the smallest real meal.",
        milestone:
          "Cook rice and one stir-fry dish and serve them together, hot, at the same time. An instructor or mentor checks the result and signs off.",
        tools: [
          { label: "masak: tumis kangkung", url: "https://vanipy.com/masak/tumis-kangkung/", note: "a stir-fry to serve with plain rice; the rice is the timing half of this milestone" },
        ],
        toolsNote:
          "The recipe is a starting point, not a spec: the milestone is that both halves land on the table hot together.",
      },
      {
        id: "c4",
        kind: "practice",
        title: "Seasoning and a protein",
        lesson:
          "Try a tofu or tempeh recipe with an experienced cook. Follow its cooking instructions, check ingredient labels and dietary needs, and taste only food that is safe to eat.",
        practice:
          "With help if needed, cook tofu or tempeh using a familiar recipe and seasoning you mixed yourself.",
        tools: [
          { label: "masak: oseng tempe", url: "https://vanipy.com/masak/oseng-tempe/", note: "tempeh fried golden, then tossed with shallot, garlic, chili and kecap: a seasoning you mix yourself" },
        ],
        toolsNote:
          "Any tempeh or tofu dish does the job; this one is written out with portions you can scale.",
      },
      {
        id: "c6",
        kind: "practice",
        title: "Treat an AI recipe as a draft",
        lesson:
          "A chatbot can invent a plausible recipe with wrong quantities, times or temperatures. Treat its output as a draft: cross-check the ratios and cooking times against a trusted recipe for the same dish, and keep the food-safety rules from earlier stages unchanged. An impressive-sounding recipe is not evidence it works.",
        practice:
          "A fictional AI recipe for fried rice says to cook 500 grams of rice in 200 milliliters of water for 5 minutes. Write what looks wrong, what you would compare it against, and the corrected quantities you would actually try first.",
        tools: [
          { label: "masak: nasi goreng", url: "https://vanipy.com/masak/nasi-goreng/", note: "a fried rice with written ratios and times to check the invented one against" },
        ],
        toolsNote:
          "The comparison is the exercise: write down every place the draft and the written recipe disagree.",
      },
      {
        id: "c7",
        kind: "practice",
        title: "Food prep for a week alone",
        lesson:
          "Food preparation, or meal prep, for a week alone is a planning skill more than a recipe skill: a short list of simple meals you already know, ingredients that overlap so nothing spoils, and one bigger batch that becomes the next day or two. Cooked food has limits, so prep covers a few days at a time, not seven: the USDA's guidance is to refrigerate leftovers promptly and reheat them hot. The goal is a week without panic-buying or wasting food, not seven new recipes.",
        practice:
          "Plan a week of dinners for one, real or on paper: pick four simple meals you can already make, note which ingredients repeat, and choose one batch-cook meal to prep ahead for two days. Write how you will store and reheat that batch safely. Then write your shopping list from the plan, grouped by how soon each item spoils.",
        tools: [
          { label: "masak: minestrone", url: "https://vanipy.com/masak/minestrone/", note: "a soup that is better the next day, with portions you can scale to a batch" },
        ],
        toolsNote:
          "Any batch dish works; this one is written out with a scale you can drag.",
      },
      {
        id: "c8",
        kind: "practice",
        title: "Cool, store and reheat leftovers",
        lesson:
          "Leftovers are a clock and a temperature, not a feeling. Bacteria grow rapidly between 40°F and 140°F, so cooked food goes into the refrigerator within 2 hours of cooking, or within 1 hour if the room is above 90°F, and reheated food has to reach 165°F. Cooling is the step people skip: a full pot of soup sits warm in the middle for hours, while the same soup split into shallow containers cools quickly. Stored cold, it keeps 3 to 4 days in the refrigerator or 3 to 4 months in the freezer, and sauces, soups and gravies are reheated to a rolling boil.",
        practice:
          "Cook a batch that leaves leftovers, and do this one timed, with a food thermometer, because every number here is an internal temperature rather than a time. Inside 2 hours of cooking, divide the food into shallow containers, cover them, write the date on each, and refrigerate. Then reheat one portion and keep the thermometer in it until it reads 165°F, checking a second spot as well, and write down the two readings, where you measured, and the date on the container. Anything that sat out longer than 2 hours, or 1 hour above 90°F, is thrown away instead of refrigerated.",
        tools: [
          { label: "masak: leftovers, cooling and reheating", url: "https://vanipy.com/masak/leftovers/", note: "the same rules as a reference page beside the recipes: 40°F to 140°F, 2 hours, 3 to 4 days, 165°F" },
          { label: "USDA FSIS: Leftovers and food safety", url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety", note: "the source both pages follow; its numbers are Fahrenheit, as written here" },
        ],
        toolsNote:
          "A cheap probe thermometer is the tool this stage is about. Without one the exercise is a guess, so buy or borrow one first.",
      },
      {
        id: "c5",
        kind: "milestone",
        title: "Milestone: cook a full meal",
        lesson:
          "A full meal is a timing puzzle: start the rice, prep everything, cook the dish that keeps warm first, finish the one that doesn't last.",
        milestone:
          "Cook a full meal, rice plus a vegetable dish plus a protein, for at least one other person. Instructor or mentor sign-off required.",
        tools: [
          { label: "masak: ayam kecap, sayur bayam and rice", url: "https://vanipy.com/masak/ayam-kecap-sayur-bayam/", note: "a whole plate in three threads: chicken in kecap, spinach and rice, all landing at the same time" },
        ],
        toolsNote:
          "The plate is one worked example of this milestone, not the only one: any staple, protein and vegetable you can land together counts.",
      },
      {
        id: "c-real",
        kind: "practice",
        title: "Cook for the certificate, then cook against other cooks",
        lesson:
          "Two real things wait at the end of this path, and they are different tests. The certificate is the BNSP competency certificate for the Cook occupation, assessed by a licensed LSP against the national work standard: the entry route is a year working as a cook, a competency-based course, or a tourism diploma that covered the units. Nothing in Indonesian law requires it to cook at home or to sell from your own kitchen; commercial kitchens, hotels and tenders ask for it, and it is what turns cooking into a job title. The competition is Chef Expo, the Indonesian Chef Association's annual event. The 2026 edition ran 6 to 9 May at NICE PIK 2 in North Jakarta with a cooking competition, a plated dessert competition, a cake decoration contest and the Indonesian Culinary Black Box Challenge.",
        practice:
          "Do two things. Find one BNSP Cook assessment near you on BNSP's own schedule list and write down its date, its testing place and the documents it asks for, plus which entry route you would use. Then pick one Chef Expo category you could enter and write the dish you would cook for it, in one paragraph, with the time you would need. Done means both are written with a date on them, and you have said which comes first for you, the certificate or the competition.",
        tools: [
          { label: "BNSP: a Cook assessment schedule, with the entry requirements", url: "https://bnsp.go.id/jadwal-sertifikasi/a2a9ae88-d20c-47b1-889d-48728f057f67", note: "read 29 Dec 2026: LSP Rajawali Hospitality Nusantara, Bandung" },
          { label: "Indonesian Chef Association: Chef Expo 2026", url: "https://indonesianchefassociation.com/event/content/chef-expo-2026", note: "read 29 Dec 2026: 6-9 May 2026, NICE PIK 2, and the competition list" },
        ],
      },
    ],
  },
  {
    id: "tidying", short: "Home", icon: '<path d="M3 11l9-8 9 8 M5 10v10h14V10 M10 20v-6h4v6"/>',
    title: "Home",
    tagline: "Clean, mend, repair and care for plants",
    status: "prototype",
    note:
      "Independent practice exercises written for sanggup. This is not an official KonMari course and is not endorsed by Marie Kondo or KonMari Media. Cleaning removes dirt; tidying means deciding what to keep. They are different jobs and this path treats them separately. The mending, repair and plant stages teach basic hand skills only; they do not cover electrical, plumbing, gas or structural work, which belongs to building maintenance or a licensed professional. Mounting a screen above a bed is clamping or fixing to furniture: an arm's rated weight is a listing's claim until it has been loaded, and nothing hangs over a face that has not been tested over the mattress first.",
    sources: [
      { label: "CDC: Cleaning and disinfecting", url: "https://www.cdc.gov/hygiene/cleaning-disinfecting/" },
      { label: "CDC: Cleaning and disinfecting with bleach", url: "https://www.cdc.gov/hygiene/about/cleaning-and-disinfecting-with-bleach.html" },
      { label: "MedlinePlus: Cleaning, disinfecting and sanitizing", url: "https://medlineplus.gov/cleaningdisinfectingandsanitizing.html" },
      { label: "KonMari: Rule 4, tidy by category", url: "https://konmari.com/marie-kondo-rules-of-tidying-category-not-location/" },
      { label: "KonMari: Rule 5, follow the right order", url: "https://konmari.com/marie-kondo-rules-of-tidying-follow-order/" },
      { label: "KonMari: Rule 6, sparks joy", url: "https://konmari.com/marie-kondo-rules-of-tidying-sparks-joy/" },
      { label: "Swedish death cleaning (döstädning), overview", url: "https://en.wikipedia.org/wiki/Swedish_death_cleaning" },      { label: "Wikipedia: Sewing", url: "https://en.wikipedia.org/wiki/Sewing" },
      { label: "Wikipedia: Houseplant", url: "https://en.wikipedia.org/wiki/Houseplant" },
      { label: "RHS: How to grow houseplants", url: "https://www.rhs.org.uk/plants/types/houseplants/growing-guide" },

    ],
    stages: [
      {
        id: "t1",
        kind: "practice",
        title: "Three different jobs",
        lesson:
          "Cleaning removes dirt and germs, usually with soap, water and scrubbing. Tidying, or decluttering, is deciding what you keep. Organizing is giving what you kept a home. Mixing the jobs is why a cleaning session turns into an hour of shuffling piles.",
        practice:
          "Pick one small surface, like a desk. Tidy it first (keep or remove each item), then give each kept item a spot, then clean the empty surface. Say out loud which job you are doing at each step.",
      },
      {
        id: "t2",
        kind: "practice",
        title: "Clean safely",
        lesson:
          "The CDC says cleaning with soap and water removes most germs on surfaces in most situations. Disinfecting is mainly needed when someone at home is sick. Never mix bleach or any disinfectant with other cleaners, because the vapors can be dangerous to breathe. Ventilate, follow the product label, and wear gloves or eye protection if the label says so.",
        practice:
          "Read the label of one cleaning product you own and write down its two most important safety instructions. Then clean one surface with plain soap and water.",
      },
      {
        id: "t3",
        kind: "practice",
        title: "Approach: the KonMari method",
        lesson:
          "Marie Kondo's method tidies by category, not by room: gather every item of one kind in one place. Her order is clothes, books, papers, komono (miscellaneous items), then sentimental items, easiest first so your decision skills grow. You pick up each item and ask whether it sparks joy. Joy is personal, so your feelings are the standard.",
        practice:
          "Do clothes only. Gather every piece you own into one pile, pick each one up, and keep what sparks joy. Decide where the rest goes (donate, pass on, recycle) and give the kept clothes a place.",
      },
      {
        id: "hm6",
        kind: "practice",
        title: "Sort one rail by what the fabric can take",
        lesson:
          "A hanging rail is for what gravity does not ruin. Knits stretch on a hanger: UNIQLO tells customers to refrain from hanging knits because it distorts the fabric, and to store them folded in a drawer, and the American Cleaning Institute says it in one line, that hanging a sweater can stretch it out of shape. Woolmark gives the reason from the drying side, that a heavy knit pulls itself out of shape when it hangs. So the first pass over a rail is a fabric sort, not a space sort: jumpers, cardigans and anything with a loose knit go on a shelf folded, and woven shirts, coats and trousers stay hanging. If a knit has to hang, the published way is to fold it and loop the body through the hanger, not to thread the sleeves and leave the body hanging from the shoulder line. Space is the second question, and the honest answer is that capacity depends on the bulk of the garments and the thickness of the hangers, not on which way round they face: a claim that a change doubled a rail needs the same clothes, the same rail and a before and after. The care label on the garment outranks all of this.",
        practice:
          "Pick one rail. Measure its length and write the number. Count the garments hanging on it now. Move every knit to a shelf, folded, and count what is left on the rail. Then test the rail: with the same garments, take one out from the middle without pushing its neighbours aside. Done means the rail length, the count before, the count after and the number of knits moved are written down, the pull-out test is recorded as passed or failed, and the first thing you would change, a hanger, a garment or the rail, is named.",
        tools: [
          { label: "Kaji: eight clothes-hanging tricks, checked against the care labels", url: "https://vanipy.com/kaji/clothes-hanging/", note: "web, read: which of the eight hold up and which are contradicted by the care guidance" },
          { label: "UNIQLO: Knitwear/Sweater Care Guide", url: "https://faq-us.uniqlo.com/articles/en_US/Knowledge/Knit-Sweater-Care-Guide/", note: "do not hang knits; store them folded" },
          { label: "American Cleaning Institute: Sweater Care", url: "https://www.cleaninginstitute.org/cleaning-tips/clothes/fabric-care/sweater-care", note: "one line on hanging, and what to store sweaters in" },
        ],
        toolsNote:
          "A tape measure, and a shelf or drawer with room for the knits. Nothing to buy: if the rail fails the pull-out test, the next thing to try is one hanger type for the whole rail, which is the change the published space advice actually makes.",
      },
      {
        id: "hm7",
        kind: "practice",
        title: "Hang a long garment short without creasing it",
        lesson:
          "A coat or a dress that reaches the floor takes the tall half of a wardrobe for itself. Both published closet methods shorten it by folding. Between Carpools lays the garment flat, folds in the two sides, slides the hanger up about a third of the way, brings it to the top and hangs it as usual. House Digest folds the garment at the waist over the bar of a hanger with a full triangle. The fold is what buys the height, and it costs a crease where the fabric turns, which is the part the videos leave out: a wool coat is the worst thing in a wardrobe to store with a fold set into it, and a fold-over can slide on a slippery lining. The video that prompted this stage said the fold keeps the garment's shape, and no care source says that.",
        practice:
          "Take the longest garment you own. Measure it from shoulder to hem and measure the height of the rail, and write both numbers. Hang it folded, by sliding the hanger up inside it or by folding it over the bar, then measure the drop again. Write the centimetres saved and where the fold line falls: at the hem, at the waist or in the lining. Leave it hanging for a week and note whether a crease set at the fold and whether the garment slipped. Done means the two measurements, the centimetres saved, the fold line's position and the week's observation are all written down.",
        tools: [
          { label: "Kaji: eight clothes-hanging tricks, checked against the care labels", url: "https://vanipy.com/kaji/clothes-hanging/", note: "web, read: the long-garment method, and what the clip claims for it that no source supports" },
          { label: "Between Carpools: our solution for hanging long dresses", url: "https://betweencarpools.com/hanging-long-dresses/", note: "the fold-the-sides, slide-the-hanger-up steps, and where the method slips" },
          { label: "House Digest: hanging and storing long dresses", url: "https://www.housedigest.com/1401425/best-method-hang-store-long-dress-organized-closet/", note: "folding over the bar of a full-triangle hanger" },
        ],
        toolsNote:
          "A tape measure and one hanger with a full triangle. Nothing to buy. If the fold sets a crease you cannot hang out, the garment belongs on a shelf or on a padded hanger in a taller space, not folded harder.",
      },
      {
        id: "t4",
        kind: "practice",
        title: "Approach: Swedish death cleaning",
        lesson:
          "Döstädning was popularised by Margareta Magnusson's 2017 book. The idea is to sort your belongings while you are well, so loved ones are not left with all of it. Some find it practical and others find it morbid. It asks a different question from KonMari: not what delights you, but what someone else would have to deal with.",
        practice:
          "Take one drawer or box. For each item ask whether anyone else would want or need it. Keep what matters, and write a one-line note for any item worth passing on. If the topic feels heavy, skip this step; it is optional.",
      },
      {
        id: "t5",
        kind: "practice",
        title: "Approach: rule-of-thumb methods",
        lesson:
          "KonMari's own site contrasts its method with rule-based advice such as discarding anything unused for two years, or getting rid of something old whenever you buy something new. Rules are quick and need less self-knowledge. Feelings-based methods fit you better but take more attention. Neither is the one right way.",
        practice:
          "Pick one shelf. Apply a rule (nothing used in the last year goes into a donate box), then look at what is left and ask the joy question about the rest. Note which approach felt easier and which felt more like you.",
      },
      {
        id: "hm4",
        kind: "practice",
        title: "Measure before you fix or buy",
        lesson:
          "Most household mistakes are measurement mistakes: the shelf that does not fit, the curtain that is ten centimetres short, the replacement part that is close but not the part. Measure the thing it has to fit, not the thing you are replacing, and write the number with its unit and the slack it can take. If it has to fit something else, measure both and note the gap. A number you did not write down is a number you will misremember in the shop.",
        practice:
          "Pick one thing you would buy or fix that has to fit something: a shelf, a curtain, a hinge, a filter, a replacement knob. Measure the space it has to fit, write the number with its unit and how much slack it can take, then write the exact size you would order.",
      },
      {
        id: "hm8",
        kind: "practice",
        title: "Measure the place a screen would hang",
        lesson:
          "A screen above a bed hangs from something the room already has: the lip of a bed frame, the edge of a nightstand, or the floor. Which one it is decides the whole purchase, and three numbers decide which one it can be. The thickness the clamp has to grip, the height from the mattress to where the screen's centre would sit, and the horizontal distance the arm has to cover. A holder states the range its jaw opens to and how far its arm reaches; a room that fails both numbers is not a shopping problem, and no picture of somebody else's setup answers it. Measure the place, not the photograph.",
        practice:
          "Pick the two or three places in your room that could hold a screen. For each, measure the thickness it would clamp to, the height from the mattress to where the screen's centre would sit, and the horizontal distance the arm has to cover, and write each number with its unit. Then choose one place and write the number that ruled the others out. Done means three sets of numbers, one chosen place, and one sentence saying which measurement decided it.",
        tools: [
          { label: "Kaji: working from bed, the five mounts and what each asks of the room", url: "https://vanipy.com/kaji/working-from-bed/#mounting", note: "web, read: the clamp, the nightstand, the floor stand and the wall, and the two specs that pick between them" },
        ],
        toolsNote:
          "A tape measure and a ruler. Nothing to buy: these numbers decide what, if anything, is worth buying, and the price list on the page is only useful once you have them.",
      },
      {
        id: "hm9",
        kind: "practice",
        title: "Test the clamp before you trust it",
        lesson:
          "An arm's weight rating is a claim on a listing until it has been loaded. A clamp that lets go when the arm is extended, or a holder that sags under a device tapped every minute, ends with a screen on a face. Two habits make the difference: margin between the rated weight and what actually hangs, which is the device plus its holder, and a tether, so a slip is a fright rather than an injury. This is also where the household decision gets made. Clamping is reversible and fixing to a wall is not, so the two tests are the ones the repair stages use (<a href='#decisions/d6'>Decisions and priorities</a>, <a href='#hardware/hm2'>Craft</a>): is it safe for you to touch, and can your attempt be undone. Anything that carries weight over your head and cannot be undone belongs to someone with a drill and a trade.",
        practice:
          "Weigh the device and its holder, and write both numbers next to the arm's rated weight. Set the arm up, load it with the real device over the mattress and never over your face, and tie the device to the arm. Leave it loaded for a day, then write what moved, sagged or slipped. Finish with the decision written down, clamp or fix to the wall or call someone, and the margin between the rating and the load that decided it.",
        tools: [
          { label: "Kaji: working from bed, before you clamp anything above your face", url: "https://vanipy.com/kaji/working-from-bed/#mounting", note: "web, read: the rated weight, the tether, and the holder that is for viewing rather than tapping" },
        ],
        toolsNote:
          "A kitchen scale, a cable tie and one day. If the margin is thin, or the arm came second-hand, the answer is a lighter screen or a stronger arm, not a tighter clamp.",
      },
      {
        id: "hm10",
        kind: "practice",
        title: "Set the height and the angle with the person under it",
        lesson:
          "A screen that suits one task is wrong for the next, because the body moves. Three settings decide whether a setup gets used: the height of the screen's centre above the mattress, the distance from the eyes, and the tilt, which should point the screen down towards a face looking up rather than sit flat overhead where the gaze is fixed. The elbow is the fourth: if the arms have to be held up to reach the keys, the setup is abandoned inside a few minutes, so the keyboard goes where the forearms already rest. Written down, the numbers let the arm be moved out of the way and put back, which is what makes it a setup rather than a lucky position.",
        practice:
          "Lie in the position you will actually work in, and have someone adjust the arm, or adjust it yourself if you can reach it. Set the height of the screen's centre above the mattress, the distance from your eyes and the tilt, and write all three with their units. Then move the arm away, put it back to those numbers, and check that a line of text reads without moving your head and the keys are reachable with your elbows resting. Done means the three numbers are written down, the rebuild matched them, and one thing you would change next is named.",
        tools: [
          { label: "Kaji: working from bed, what it costs your body", url: "https://vanipy.com/kaji/working-from-bed/#ergonomics", note: "web, read: the neck, the elbows, the eyes and the 15 to 20 minute rule" },
        ],
        toolsNote:
          "A tape measure, and a second person if there is one. The numbers are the deliverable: a setup nobody wrote down is rebuilt wrong the first time the bed is made.",
      },
      {
        id: "t6",
        kind: "milestone",
        title: "Milestone: reset one room",
        lesson:
          "Put the three jobs together: tidy with the approach you liked best, give things homes, then clean surfaces safely.",
        milestone:
          "Tidy, organize and clean one room or one corner using the approach you prefer, following the product labels. Someone you live with or a mentor looks at the result and signs off.",
      },
      {
        id: "hm5",
        kind: "practice",
        title: "Measure the water before you buy a pump",
        lesson:
          "Choosing how water gets up to a tank is three measurements and one multiplication. Lift is the vertical height from the water's surface at the source to where the water has to arrive, taken with a tape or a hose filled with water, not paced along the pipe. Flow is how much the source gives in a minute, measured by timing a bucket. Fall is the drop the source offers over the run you could give it, and it only matters if you are considering a ram. The three answers point at different machines. Carrying costs time and nothing else. An electric pump lifts whatever you ask, and adds a power bill and a dependence on power. A ram needs a fall of at least about a metre, spends most of the water it uses, and delivers source flow times the fall divided by the lift, times an efficiency of about 0.6: at a lift thirty times the fall, one litre in fifty. This stage is measuring and arithmetic only. It does not touch a pipe, and plumbing that holds pressure in a house is a plumber's job.",
        practice:
          "Measure your own water. Write the vertical lift from the surface of your source, a ground tank, a well or the mains inlet, to the tank or tap it has to reach, in metres, and say how you measured it. Time a bucket at the source and write the flow in litres a minute. If you have a fall to work with, measure that too. Then compute what a ram would deliver: source flow times 0.6, times the fall divided by the lift, in the same units, turned into litres a day. Compare that with what you use in a day, from a meter reading or a count of buckets. Done means the lift, the flow and the fall are written with their units, the ram's daily delivery is computed, and the choice, carry, electric or ram, is written down with the number that decided it.",
        tools: [
          { label: "Kaji: a ram pump, lifting water with the fall you already have", url: "https://vanipy.com/kaji/ram-pump/", note: "web, read: the cycle, the 60% figure, and what the clip leaves out" },
          { label: "NC State Extension: Hydraulic Ram Pumps", url: "https://content.ces.ncsu.edu/hydraulic-ram-pumps", note: "the design equation, the 3 ft minimum fall and the 0.6 efficiency it assumes" },
        ],
        toolsNote:
          "A tape measure or a clear hose for the lift, a bucket and a phone timer for the flow, and a water meter or a bill for the daily use. Nothing to buy.",
      },
      {
        id: "h-real",
        kind: "practice",
        title: "No certificate to sit, and no contest to enter",
        lesson:
          "Home organising in Indonesia has businesses but no credential. Professional organisers work as companies, and there is no licensing body, no national work standard for the occupation and no assessment to sit, so nothing exists to put at the end of this path. There is no competition either: no organiser association runs a judged contest, and the work is published as a before-and-after portfolio rather than as entries. The certificates you will find on offer are course brands selling their own method, which is a different thing from a credential and should be read as training. The honest end of this path is your own house, judged by whether it is still tidy a month later.",
        practice:
          "Write the paragraph that would be your portfolio entry if a client asked: the room you fixed, what left, what stayed and how you decided. Photograph the room today and again in thirty days. Done means the paragraph and both photographs exist, and the second is taken on the date it says. Then search once for a professional organiser certificate in Indonesia and write one line on who issues it; if it is a course brand rather than a BNSP-licensed body, say so in the line.",
        tools: [
          { label: "Professional Organizer Indonesia: the business, since 2017", url: "https://professionalorganizerindonesia.com/story/", note: "read 29 Dec 2026: a company with a founder story, no certification scheme" },
        ],
      },
    ],
  },
  {
    id: "decisions", short: "Decisions", icon: '<path d="M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01"/>',
    title: "Decisions and priorities",
    tagline: "Decide what comes first, then choose on purpose",
    status: "prototype",
    note:
      "General skill practice with your own everyday tasks and low-stakes choices. sanggup does not rank tasks or make decisions for you and is not personal advice. For health, money, legal or safety decisions, talk to a qualified person.",
    sources: [
      { label: "MindTools: Eisenhower's urgent/important principle", url: "https://www.mindtools.com/al1e0k5/eisenhowers-urgentimportant-principle/" },
      { label: "James Clear: The Eisenhower Box", url: "https://jamesclear.com/eisenhower-box" },
      { label: "Amazon 2015 shareholder letter (one-way and two-way doors)", url: "https://s2.q4cdn.com/299287126/files/doc_financials/annual/2015-Letter-to-Shareholders.PDF" },
      { label: "Farnam Street: Reversible and irreversible decisions", url: "https://fs.blog/reversible-irreversible-decisions/" },
      { label: "Wikipedia: Thomas-Kilmann Conflict Mode Instrument", url: "https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument" },
      { label: "The Myers-Briggs Company: History and validity of the TKI", url: "https://ap.themyersbriggs.com/themyersbriggs-history-validity-tki.aspx" },
      { label: "Kaji: five conflict modes, explained", url: "https://vanipy.com/kaji/conflict-modes/" },
    ],
    stages: [
      {
        id: "p1",
        kind: "practice",
        title: "Empty your head",
        lesson:
          "You cannot rank what you have not listed. A brain dump gets every open task, worry and errand out of your head and onto one list, with no sorting yet.",
        practice:
          "Set a ten-minute timer and write down everything you think you should do. Do not order or judge the list.",
      },
      {
        id: "p2",
        kind: "practice",
        title: "Urgent versus important",
        lesson:
          "In 1954 Dwight Eisenhower said he had two kinds of problems, the urgent and the important. The Eisenhower box sorts tasks into four groups: urgent and important (do now), important but not urgent (schedule), urgent but not important (delegate or shorten), and neither (drop). Urgent things shout; important things are the ones that matter to your goals. A common shorthand for handling the four groups is the 4D mnemonic: Do the urgent and important now, Delegate what someone else can do, Delay (schedule) what matters but can wait, and Delete the rest. Shared skill: the same 4D sort is also practiced in <a href='#focus/f2'>Focus and habits</a>, for triaging interruptions.",
        practice:
          "Sort your brain dump into the four groups. Notice how many items felt urgent but did not matter much.",
      },
      {
        id: "p3",
        kind: "practice",
        title: "Choose one to three",
        lesson:
          "A priority list with fifteen priorities is just a list. Choose the one to three things that would make today a good day, and say what you are choosing not to do.",
        practice:
          "Pick at most three tasks for tomorrow and write one thing that is explicitly not happening. Do them tomorrow in order.",
      },
      {
        id: "d1",
        kind: "practice",
        title: "One-way or two-way door?",
        lesson:
          "Jeff Bezos wrote in a 2015 letter that some decisions are close to irreversible, like a one-way door, and deserve slow, careful thought. Most decisions can be changed, like a two-way door, and can be made quickly. Treating every choice as a one-way door makes you slow and stops you from trying things.",
        practice:
          "List three choices you are putting off. Label each one-way or two-way. Make the easiest two-way one today.",
      },
      {
        id: "d2",
        kind: "practice",
        title: "State the decision",
        lesson:
          "Many stuck decisions are unclear questions. Write the decision as a question, set a deadline, and list at least three options, including doing nothing and a middle option. Add what information would change your mind.",
        practice:
          "Pick one real, low-stakes choice, such as where to eat on the weekend or which book to read next. Write the question, deadline and three options.",
      },
      {
        id: "d3",
        kind: "practice",
        title: "Compare on what matters",
        lesson:
          "Choose two or three criteria that matter to you, such as cost, effort or enjoyment, and score each option. The numbers help you think, but they do not decide for you. If the result surprises you, that tells you something about what you actually want.",
        practice:
          "Score your options against your criteria. Then check your gut: does the top score feel right? If not, write down why.",
      },
      {
        id: "d4",
        kind: "practice",
        title: "Decide, then look back",
        lesson:
          "A good decision is not the same as a good outcome, because luck is involved. Writing down what you expected lets you learn from the result later without rewriting your memory.",
        practice:
          "Make your choice. Write what you expect to happen and why. Set a reminder to compare with what really happened.",
      },
      {
        id: "d5",
        kind: "practice",
        title: "Choose a conflict mode on purpose",
        lesson:
          "When two people's concerns clash, the Thomas-Kilmann model sorts responses into five modes along two questions: how assertive you are about your own concerns, and how cooperative you are about the other person's. Competing pushes for your own way, collaborating works toward a solution that fully satisfies both sides, compromising splits the difference, avoiding sidesteps the issue for now, and accommodating yields to the other person. No mode is always right: each buys something and costs something, so picking one is a decision like any other in this path. The model is named after Kenneth Thomas and Ralph Kilmann's 1974 questionnaire, which is a paid instrument; you do not need it to use the idea. Shared skill: the same five modes are also practiced in <a href='#work/ca17'>the Career path</a> and in <a href='#network/nt20'>Network and community</a>.",
        practice:
          "Take one real low-stakes disagreement you are putting off. Write one sentence for each of the five modes: what it would look like here and what it would cost. Then choose one on purpose, write why it fits, and try it this week.",
      },
      {
        id: "p4",
        kind: "practice",
        title: "Review and adjust",
        lesson:
          "Priorities change as things happen. A short review shows what you finished, what slipped and why, so your next choice is better informed.",
        practice:
          "At the end of tomorrow, write which of your three got done, what got in the way, and what you would change in how you ranked them.",
      },
      {
        id: "d6",
        kind: "practice",
        title: "Fix, call, or leave it",
        lesson:
          "Most household problems are not decisions about repair, they are decisions about who does it. Two questions sort them: is it safe for you to touch, and can your attempt be undone? Gas, mains wiring and anything structural are call-someone every time, because the cost of being wrong is not a repair bill. A loose hinge, a nail hole or a wobbly leg are yours if you can undo your attempt. Everything else can wait, and waiting is a decision too as long as you write down what would make you act. The same two questions decide whether a work task is yours to fix or someone else's to own.",
        practice:
          "Take one real thing in your home that is broken or wearing out. Write the two tests for it: is it safe for you to touch, and can your attempt be undone. Then pick one of three: fix it yourself, call someone with a name and a number, or leave it and write the condition that would change your mind.",
      },
      {
        id: "d-real",
        kind: "practice",
        title: "What exists for decisions, and what does not",
        lesson:
          "There is no credential for deciding well and no competition in it. What Indonesia certifies is a job that is mostly decisions: the public policy analyst, at three levels of the national framework, assessed by a licensed body against a work standard. That certificate says someone can analyse a policy problem to a standard, and it is a government and consulting credential, not a licence to make your own choices. It is worth knowing because it is the nearest thing that exists, and reading its units is the clearest picture of what a trained decision looks like: define the problem, gather evidence, weigh options, write the reasoning. Nothing in law requires it, and no contest judges decisions.",
        practice:
          "Take one decision you are actually facing and write it in the shape that scheme's units describe: the problem in one sentence, the evidence you have and the evidence you are missing, three options with what each costs, and the reasoning that picks one. Then read the level-5 scheme's unit list and mark the two units you did badly. Done means the page exists with all four parts and two units are marked.",
        tools: [
          { label: "LSP Administrasi Publik Indonesia: the public policy analyst schemes, levels 5 to 7", url: "https://www.iapa.or.id/lspapi/skema-sertifikasi/", note: "read 29 Dec 2026: the nearest credential that exists, and it is for a job" },
        ],
      },
    ],
  },
  {
    id: "focus", short: "Focus", icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12h.01"/>',
    title: "Focus and habits",
    tagline: "Work in short, protected blocks",
    status: "prototype",
    note:
      "Independent practice based on the publicly described Pomodoro Technique by Francesco Cirillo. Not an official course; Pomodoro is a registered mark of its owner. General time-management practice, not advice for attention or health conditions. The habits stages are independent exercises inspired by ideas in James Clear's Atomic Habits, written in our own words; this is not an official course and is not endorsed by the author or publisher.",
    sources: [
      { label: "Pomodoro Technique: what it is", url: "https://www.pomodorotechnique.com/what-is-the-pomodoro-technique/" },
      { label: "NIH NICHD: The Pomodoro Technique", url: "https://science.nichd.nih.gov/confluence/display/newsletter/2020/05/07/The+Pomodoro+Technique:+An+Effective+Time+Management+Tool" },
      { label: "James Clear: Atomic Habits summary", url: "https://jamesclear.com/atomic-habits-summary" },
      { label: "James Clear: How to start new habits that stick", url: "https://jamesclear.com/three-steps-habit-change" },      { label: "Getting Things Done: the method", url: "https://gettingthingsdone.com/what-is-gtd/" },
      { label: "Building a Second Brain", url: "https://www.buildingasecondbrain.com/" },
      { label: "AI Safety for Fleshy Humans: a whirlwind tour (Nicky Case with Hack Club)", url: "https://aisafety.dance/" },
      { label: "Wikipedia: Zettelkasten", url: "https://en.wikipedia.org/wiki/Zettelkasten" },
      { label: "Wikipedia: Spaced repetition", url: "https://en.wikipedia.org/wiki/Spaced_repetition" },
      { label: "Wikipedia: Method of loci", url: "https://en.wikipedia.org/wiki/Method_of_loci" },

    ],
    stages: [
      {
        id: "f1",
        kind: "practice",
        title: "One task, one block",
        lesson:
          "The Pomodoro Technique, developed by Francesco Cirillo in the late 1980s, uses a kitchen timer to split work into intervals, typically 25 minutes, with short breaks. Pick one task, set the timer, and work only on that task until it rings.",
        practice:
          "Choose one task. Set a timer for 25 minutes, work only on it, then take a short break away from your screen.",
      },
      {
        id: "f2",
        kind: "practice",
        title: "Handle interruptions",
        lesson:
          "Distractions will come, from your phone and from your own mind. Write the interruption down on a scrap of paper and go back to the task, then deal with it during a break. When a request interrupts you, triage it with the 4D sort: Do, Delegate, Delay, Delete. Shared skill: the 4D mnemonic has its home in <a href='#decisions/p2'>Decisions and priorities</a>.",
        practice:
          "Do another block with your phone out of reach. Keep a paper list of every urge to switch and what it was about.",
      },
      {
        id: "f3",
        kind: "practice",
        title: "Fit the block to you",
        lesson:
          "25 minutes is a starting point, not a law. Longer or shorter blocks may suit your task or energy. Track how many blocks a task actually takes so your plans get more realistic.",
        practice:
          "Try one block with a different length. Write which length felt right and how many blocks your task took.",
      },
      {
        id: "h1",
        kind: "practice",
        title: "The habit loop",
        lesson:
          "Clear splits a habit into four parts: a cue that predicts a reward, a craving that motivates you, the response you actually do, and the reward at the end. If you can name those four parts, you can change one of them.",
        practice:
          "Pick one habit you already have, good or bad, and write its cue, craving, response and reward.",
      },
      {
        id: "h2",
        kind: "practice",
        title: "Make it obvious and easy",
        lesson:
          "The book turns the loop into four laws: make the cue obvious, make the habit attractive, make the response easy, make the reward satisfying. Start with the easy law: shrink the habit until it takes about two minutes, and attach it to something you already do.",
        practice:
          "Choose one new habit and shrink it to a two-minute version. Write it as: after I do X, I will do Y.",
      },
      {
        id: "h3",
        kind: "practice",
        title: "Make it satisfying",
        lesson:
          "A habit survives when finishing it feels good. Immediate rewards and a visible record, like a tick on a calendar, help. A missed day is not failure; the useful rule is to get back on track the next day.",
        practice:
          "Do your two-minute habit for the next three days and mark each day. If you miss one, just do it the next day and note why you missed.",
      },
      {
        id: "h4",
        kind: "practice",
        title: "Adjust the system",
        lesson:
          "If the habit is not sticking, change the cue, the size or the place before blaming yourself. Clear's point is that the system matters more than a one-time goal.",
        practice:
          "Look at your three days. Change one thing about the cue, the size or the reward, and keep going for another three days.",
      },
      {
        id: "h5",
        kind: "practice",
        title: "Capture everything, clarify next actions",
        lesson:
          "Getting Things Done is a method for clearing your head: capture every open loop into a trusted list instead of holding it in memory, then clarify each item into the very next physical action. A weekly review keeps the lists current. The method works on paper; no app is required.",
        practice:
          "Do a ten-minute capture: write down everything on your mind, real or fictional, without organizing. Then take three items and write the next concrete action for each, starting with a verb. Finish by scheduling one weekly review moment.",
        tools: [
          { label: "tindak web", url: "https://vanipy.com/tindak/", note: "tasks stay in this browser: no Android or DeltaChat sync, no alerts" },
        ],
      },
      {
        id: "h6",
        kind: "practice",
        title: "Keep a second brain of notes",
        lesson:
          "Building a Second Brain, Tiago Forte's method, treats notes as a system outside your head: capture what resonates, organize by actionability, distill to the essentials, and express by reusing notes in real output. The point is not hoarding information but having your past thinking available when you make things.",
        practice:
          "Take one article or idea you found interesting recently, real or imagined. Write a note in your own words: the core idea in two sentences, why it matters to you, and one place you could use it. Then write a two-line distilled version you could find useful a year from now.",
      },
      {
        id: "h7",
        kind: "practice",
        title: "Link small notes, Zettelkasten style",
        lesson:
          "A Zettelkasten is a card file of small notes, each holding one idea, linked to related notes by references or tags. The links are the value: new ideas connect to old ones, and clusters of linked notes become material for writing. Paper cards work fine; the method predates computers.",
        practice:
          "Write three small notes, real or fictional, each with one idea and a title. For each note, add one link to another note with a line about why they connect. Then write one sentence about the idea that only became visible because of the links.",
      },
      {
        id: "h8",
        kind: "practice",
        title: "Remember with spaced repetition",
        lesson:
          "Spaced repetition means reviewing information at increasing intervals, just before you would forget it, which beats cramming for long-term memory. Flashcards are the classic tool: a prompt on one side, a short answer on the other, reviewed on a schedule. The mechanic is the same in paper or software: a deck per topic, cards added as you meet them, and a review queue that shows only what is due. AI Safety for Fleshy Humans is a worked example, since each of its parts ends with optional flashcards in the page and a downloadable Anki deck, and its author points out that the in-page flashcard app is third party while Anki is the open-source alternative you can keep. Paper cards and a box do the same job.",
        practice:
          "Make five paper flashcards for something you want to remember, real or fictional: a prompt on the front, a short answer on the back. Review them today, then plan reviews for tomorrow, three days, and a week, and note which cards were hardest. Finish by writing where your deck would live, paper, Anki, or another app, and one reason for that choice.",
      },
      {
        id: "h9",
        kind: "practice",
        title: "Build a small mind palace",
        lesson:
          "The method of loci, the mind palace, is an ancient memory technique: place the things you want to remember at spots along a route you know well, like the rooms of your home, then walk the route in your mind to recall them. Vivid, unusual images stick better than plain ones.",
        practice:
          "Pick a familiar route, real or imagined, with six spots in a fixed order. Place six fictional shopping items along it as vivid images, then write the list from memory by walking the route. Check what you missed and make those images stranger.",
      },
      {
        id: "h10",
        kind: "practice",
        title: "Keep your manual routes working",
        lesson:
          "Every AI-assisted habit in this app has a manual route, and it is worth keeping that route in shape: a paper list still plans a day, a cookbook still feeds you, asking a person still answers a question, and doing arithmetic by hand still catches a wrong total. Tools fail, accounts lock, connections drop. Managing without AI is not rejecting it; it is knowing you can still function when it is not there.",
        practice:
          "Pick one thing you usually do with an app or AI, real or imagined, and do it fully by hand once: plan tomorrow on paper, cook from a written recipe, or work out a budget with a calculator. Write what was slower, what was actually fine, and which manual route you want to keep practiced.",
      },
      {
        id: "h11",
        kind: "practice",
        title: "Get back on track after a break",
        lesson:
          "Routines break: illness, travel, a busy month, or plain lost motivation. Getting back on track starts with taking stock without beating yourself up: what was working, what slipped, what is still true. Then restart smaller than your old peak. One easy session done today rebuilds more trust in yourself than a heroic plan abandoned by Friday. The streak is not the habit; returning is the habit.",
        practice:
          "Pick one lapsed routine, real or fictional. Write what it looked like at its best, then design a restart at half that size or less, scheduled for a specific day this week. Add one line about what you will tell yourself on the first day you slip again.",
      },
      {
        id: "h12",
        kind: "practice",
        title: "Notice when AI does your thinking",
        lesson:
          "Relying on a chatbot for every answer can quietly become a habit: asking before trying, accepting the first answer, being unable to explain it afterward. The check is simple: try first without AI, write your own judgment before asking, and make sure you can explain any answer with the chat closed. Setting boundaries, like AI-free tasks or hours, keeps the tool serving your thinking instead of replacing it. This is about habits, not a medical diagnosis: if use feels compulsive and distressing, that deserves the same care as any other stubborn habit, including professional support.",
        practice:
          "Pick one question you would normally ask a chatbot today, real or fictional. Write your own answer or judgment first, in full sentences. Only then compare with the AI answer, note where yours held up and where it did not, and practice explaining the final answer out loud without looking.",
        tools: [
          { label: "menit", url: "https://vanipy.com/menit/", note: "web version: estimates your time in AI apps from minutes you type in from Digital Wellbeing; no automatic usage access" },
        ],
      },
      {
        id: "h13",
        kind: "practice",
        title: "Log where the attention went",
        lesson:
          "Attention is easier to change when you can see it. A three-day log is enough: for each day write the block you planned, what actually interrupted it, and one number for how you felt at midday. Numbers beat adjectives, and three days is short enough that you finish it. The same three days can carry a sleep and energy check, which is why the two are worth doing together: one log, two columns, one change.",
        practice:
          "Keep a three-day log with three columns: the block you planned, what interrupted it, and your energy at midday from one to five. At the end, write one change you would make to the block and one to the day.",
      },
      {
        id: "h14",
        kind: "practice",
        title: "Tour AI safety with flashcards, not vibes",
        lesson:
          "AI Safety for Fleshy Humans is a three-part tour by Nicky Case with teenagers at Hack Club, published across May 2024, August 2024 and December 2025, and it is friendly and slightly opinionated on purpose. Two distinctions it keeps apart are the ones most arguments merge: logic against intuition inside the machine, and risk from the AI against risk from people using it. Part two lays out seven sub-problems, from goal mis-specification and instrumental convergence to interpretability, robustness, algorithmic bias, goal mis-generalisation, and the question of what humane values are. Every part also carries optional spaced-repetition flashcards and an Anki deck, with the author noting that the in-page flashcard app is third party and Anki is the open-source alternative.",
        practice:
          "Read part one and part two, and after each write the seven sub-problems from memory before checking. Then take one sub-problem you did not believe at first and write what evidence would change your mind. Use the flashcards if they help: the point is recall, not reading twice. Done means both parts read, the seven written from memory with the gaps marked, and that one belief written down. The project's repository states no standard licence, so this stage links to the site and copies none of its text.",
      },
      {
        id: "f-real",
        kind: "practice",
        title: "Focus has no credential, and the nearest one is for trainers",
        lesson:
          "No credential exists for focus, attention or habits in Indonesia, and no competition judges them. The nearest scheme is productivity: a licensed body certifies productivity promoters, people who run productivity programmes inside organisations, against units such as socialising productivity, planning an improvement programme and presenting it. That is a trainer's certificate, not a certificate that you concentrate, and the difference matters: one is awarded for running a course, the other would be a claim about your own behaviour that no assessment can make. Nothing in law requires either. What is left is the measurement this path already asks for, which is the only honest evidence.",
        practice:
          "Run a two-week record instead of looking for a certificate. For ten working days write down the one thing you did first each morning and how long you held it before switching, and count the switches. Done means ten days are recorded, the switches are counted rather than estimated, and you can name the hour of the day your attention is worst. Then read the productivity promoter's unit list once and note in a line why it would not answer this.",
        tools: [
          { label: "LSP Produktivitas Nasional: the productivity schemes", url: "https://lspproduktivitas.or.id/skema-sertifikasi/", note: "read 29 Dec 2026: schemes for productivity promoters, not for personal focus" },
        ],
      },
    ],
  },
  {
    id: "projects", short: "Projects", icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16 M15 4v16"/>',
    title: "Projects and business",
    tagline: "Kanban boards and sprints",
    status: "prototype",
    note:
      "Independent introduction to Kanban and Scrum sprints based on the public Kanban Guide and Scrum Guide. Not an official course and not a certification path. For team work, adapt to how your team agrees to work. The business stages are general-purpose organizing tools, not business, tax or legal advice; how you apply them depends on your actual situation, and for regulated decisions you should talk to a qualified professional.",
    sources: [
      { label: "Kanban University: The Official Guide to the Kanban Method", url: "https://kanban.university/kanban-guide/" },
      { label: "Atlassian: What is Kanban", url: "https://www.atlassian.com/agile/kanban" },
      { label: "The Scrum Guide", url: "https://scrumguides.org/scrum-guide.html" },
      { label: "Scrum.org: The Scrum events", url: "https://www.scrum.org/learning-series/scrum-events/" },
      { label: "Objectives and key results (OKR), overview", url: "https://en.wikipedia.org/wiki/Objectives_and_key_results" },
      { label: "Performance indicator (KPI), overview", url: "https://en.wikipedia.org/wiki/Performance_indicator" },
      { label: "Standard operating procedure (SOP), overview", url: "https://en.wikipedia.org/wiki/Standard_operating_procedure" },
      { label: "Responsibility assignment matrix (RACI), overview", url: "https://en.wikipedia.org/wiki/Responsibility_assignment_matrix" },
      { label: "Ready.gov: Business Continuity Planning", url: "https://www.ready.gov/business-continuity-plan" },
      { label: "Wikipedia: Bootstrapping (business)", url: "https://en.wikipedia.org/wiki/Bootstrapping" },
      { label: "Wikipedia: Project management", url: "https://en.wikipedia.org/wiki/Project_management" },
      { label: "Precious Plastic: open-source plastic recycling machines and community", url: "https://preciousplastic.com/" },

    ],
    stages: [
      {
        id: "j1",
        kind: "practice",
        title: "Make work visible",
        lesson:
          "Kanban starts by showing your work on a board. Draw columns for the stages work moves through, such as To do, In progress and Done, and put each task on a card. The board should match how you really work.",
        practice:
          "Draw a three-column board on paper or in a notes app and put every task of one small project on it.",
      },
      {
        id: "j2",
        kind: "practice",
        title: "Limit work in progress",
        lesson:
          "The second idea in Kanban is limiting how much is in progress at once. Too many open tasks means nothing finishes. Pull a new card only when there is room.",
        practice:
          "Set a limit of two cards in In progress. Work for a few days and notice what you finish first.",
      },
      {
        id: "j3",
        kind: "practice",
        title: "Work in sprints",
        lesson:
          "In Scrum, a Sprint is a fixed-length period of one month or less. You plan a goal, work on it, hold a short daily check-in to adjust, then review the result and look back at how you worked. A new sprint starts right after the last one.",
        practice:
          "Plan a one-week sprint for your project: write one sprint goal and pick the cards that serve it.",
      },
      {
        id: "j4",
        kind: "practice",
        title: "Review and retrospect",
        lesson:
          "At the end of a sprint, review what you finished, then ask what to change about how you worked. The retrospective exists to improve quality and effectiveness.",
        practice:
          "At the end of the week write what got done, what blocked you, and one change for the next sprint.",
      },
      {
        id: "bu1",
        kind: "practice",
        title: "Set goals people can measure",
        lesson:
          "An OKR pairs an Objective, a qualitative goal worth chasing, with a few Key Results, numbers that show whether you got there. The format came out of Intel and spread through Google. Vague goals drift; measurable key results force the conversation about what done means. Shared skill: OKRs are also practiced in <a href='#network/cb8'>Network and community</a>, for member and sponsor benefits.",
        practice:
          "Write one objective for your work, business or community for the next three months, with three key results you can actually measure. Check each: could a stranger tell whether it happened?",
      },
      {
        id: "bu2",
        kind: "practice",
        title: "Watch the numbers that matter",
        lesson:
          "A KPI is a number you watch over time to judge the health of an activity. A few honest numbers beat a dashboard of decorations: every KPI needs a target, an owner and a moment you look at it, or it is trivia. Shared skill: KPIs are also practiced in <a href='#network/cb8'>Network and community</a> and the Career path. Shared skill: KPIs are also practiced in Branding and creator, for marketing.",
        practice:
          "Pick one activity and choose at most three numbers that would tell you it is healthy. For each, write the target, who looks at it and when.",
      },
      {
        id: "bu3",
        kind: "practice",
        title: "Write it once, run it many times",
        lesson:
          "A standard operating procedure is the written version of a repeated task: steps clear enough that someone else gets the same result without asking you. Start with the tasks you repeat most or hand off first; the test of an SOP is whether it works without its author in the room. Shared skill: SOPs are also practiced in <a href='#network/cb5'>Network and community</a> and Teaching and mentoring.",
        practice:
          "Write a one-page SOP for one task you repeat. Hand it to someone and watch them run it from the note alone. Fix the two places they stumbled.",
      },
      {
        id: "bu4",
        kind: "practice",
        title: "Who does what",
        lesson:
          "Unclear ownership is how shared work dies. RACI names the roles: Responsible does the work, Accountable owns the outcome (exactly one person), Consulted gives input before, Informed hears after. Writing the letters next to names surfaces gaps and double-ownership before they cost you. Shared skill: RACI is also practiced in <a href='#network/cb3'>Network and community</a> and the Career path.",
        practice:
          "Take one current project or recurring process. List its five main tasks and write R, A, C or I next to each person involved. Fix any task with no A, or two.",
      },
      {
        id: "bs1",
        kind: "practice",
        title: "Start with what you have",
        lesson:
          "Bootstrapping in business means starting without external capital: founders survive on internal cash flow and stay very cautious with expenses. Funding typically moves from personal savings, to customer revenue keeping the business afloat, to reinvesting profits for growth, which keeps control with you. Shared skill: the household budgeting that frees money to start is the <a href='#money/b2'>Money and FIRE</a> path.",
        practice:
          "List what you could start this month with only what you already have: skills, tools, contacts and a small amount of savings. Write down the smallest version that a real customer could pay for.",
      },
      {
        id: "bs2",
        kind: "practice",
        title: "Cash flow decides",
        lesson:
          "A bootstrapped venture lives or dies on cash flow: money from customers must cover day-to-day expenses before anything else. Know your monthly costs, get paid promptly, and treat every expense as a choice against survival; a project that looks profitable on paper can still sink if the money arrives late. Shared skill: winning the first customers is the marketing stages in <a href='#branding/mk1'>Branding and creator</a>; watching the numbers that matter is the KPI stage in this path.",
        practice:
          "Sketch one month of cash flow for your smallest offer: money in, when; money out, when. Mark the tightest week and write one thing you would cut or delay if it came true.",
      },
      {
        id: "pb9",
        kind: "practice",
        title: "Keep people, tasks and updates in sync",
        lesson:
          "Projects drift when people hold different pictures of the same work. Project management treats planning and control as its own discipline: one shared task list with owners and dates, a short regular update where everyone hears the same status, and one place where decisions are written down. Syncing is not more meetings; it is making sure nobody has to guess what changed, what is blocked, or what happens next. Shared skill: updating your manager is the manage up stage in <a href='#work/ca5'>the Career path</a>.",
        practice:
          "Take any project, real or imaginary, with at least two people in it. Write its one-page sync sheet: the task list with owners and dates, when the regular update happens, and where decisions get recorded. Run one mock update aloud in two minutes.",
      },
      {
        id: "j6",
        kind: "practice",
        title: "Learn how plastic recycling workshops work",
        lesson:
          "Precious Plastic, a project from the One Army community, publishes open-source machines and guides so local workshops can shred and press waste plastic into new products like sheets, tiles and furniture. The machines are workshop-scale, not kitchen appliances: shredding and melting plastic involves heat, fumes and moving parts, so this is a community-workshop activity with proper equipment and ventilation, not a home experiment. The accessible first step is learning which plastics can be recycled and finding a local workshop or collection point.",
        practice:
          "Look at three plastic items you would normally throw away, real or imagined, and find the recycling code on each. Write which local option, real or fictional, could take each one: regular recycling collection, a Precious Plastic-style workshop, or neither. Then list two questions you would ask a workshop before bringing material.",
      },
      {
        id: "bu5",
        kind: "milestone",
        title: "Milestone: keep it running",
        lesson:
          "Continuity planning is the business version of preparedness: identify the functions that must keep running, plan backups for people, places and systems, mitigate what you can ahead of time, and practice the plan. Ready.gov publishes the standard outline. Shared skill: household-scale preparedness is the <a href='#disaster/s3'>Safety and emergencies</a> path.",
        milestone:
          "Draft a one-page continuity plan for a real activity you are responsible for: critical functions, one backup each, and a date to rehearse it. Someone who would have to execute it reviews the plan and signs off.",
      },
      {
        id: "p-real",
        kind: "practice",
        title: "Sit the project management assessment, then enter the challenge",
        lesson:
          "Project management has a real certificate in Indonesia and a real competition. The certificate is the BNSP occupation scheme for project management, at junior and middle expert level, assessed by LSP Manajemen Proyek IAMPI, which is licensed by BNSP; the international ones, PMP and IPMA, are the other route and are not required by law. The competition is the Project Management Challenge run by the PMI Indonesia Chapter: a bootcamp and case competition for university teams, with the 2026 final in Bandung on 5 to 7 June and 51 teams registered from three countries. Note the limit honestly: the challenge is built for students, so an adult entering it is going around the student route rather than through a professional one.",
        practice:
          "Pick one real project you ran, past or current, and write the five documents the assessment asks about: the scope statement, the schedule with dependencies, the cost estimate, the risk list with two mitigations, and the closing report with what actually happened. Done means all five exist for the same project and the closing report names one thing you would do differently. Then read the challenge's rules page and write whether you are eligible and what your team would be.",
        tools: [
          { label: "BNSP: LSP Manajemen Proyek IAMPI, three schemes", url: "https://bnsp.go.id/lsp/manajemen-proyek-iampi", note: "read 29 Dec 2026: Ahli Muda, Ahli Madya, and the licence number" },
          { label: "Project Management Challenge 2026, PMI Indonesia Chapter", url: "https://pmc.pmi-indonesia-chapter.org/", note: "read 29 Dec 2026: Bandung, final 5-7 June 2026, university teams" },
        ],
      },
    ],
  },
  {
    id: "disaster", short: "Safety", icon: '<path d="M12 3l10 18H2z M12 10v5 M12 18h.01"/>',
    title: "Safety and emergencies",
    tagline: "Prepare, respond safely, know when to call",
    status: "prototype",
    note:
      "Preparedness and awareness basics from Indonesian authorities, Ready.gov and the Red Cross. Local hazards and official instructions differ by area and event, so follow your local disaster agency (BPBD), BMKG and BNPB first. In a real emergency in Indonesia, call 119 for medical help; 112 is the integrated emergency number in the cities and regencies that run it, so check whether yours does. Elsewhere, use your local number. This path does not make you a trained rescuer or survival expert, and reading it does not train or qualify you in first aid: CPR and choking response must be learned hands-on from a qualified instructor. A chatbot is not a responder: in an emergency, call professionals first, not AI.",
    sources: [
      { label: "Kemenkes Pusat Krisis: Tas Siaga Bencana (cites BNPB)", url: "https://pusatkrisis.kemkes.go.id/mari-siapkan-tas-siaga-bencana" },
      { label: "Red Cross: Adult and child choking", url: "https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking" },
      { label: "Red Cross: Management of foreign body airway obstruction (guidelines)", url: "https://guidelines.redcross.org/guidelines-database/foreign-body-airway-obstruction/" },
      { label: "Red Cross: CPR training formats", url: "https://www.redcross.org/take-a-class/cpr" },
      { label: "MedlinePlus: Abdominal thrusts", url: "https://medlineplus.gov/ency/article/000047.htm" },
      { label: "PMI: Pelatihan relawan (first aid, CPR and AED)", url: "https://pmipusat.org/pelatihan-relawan/" },
      { label: "Kemenkes PSC 119: how to make an emergency call", url: "https://psc.kemkes.go.id/web/cara-melakukan-panggilan-emergency-call-119" },
      { label: "Layanan 112, Indonesia emergency call (Kominfo)", url: "https://layanan112.komdigi.go.id/tentang" },
      { label: "BMKG: Petunjuk keselamatan gempabumi dan tsunami", url: "https://content.bmkg.go.id/wp-content/uploads/Large-Prints-Petunjuk-keselamatan-Gempabumi-Tsunami.pdf" },
      { label: "Ready.gov: Build a kit", url: "https://www.ready.gov/kit" },
      { label: "Ready.gov: Practice your home fire escape plan", url: "https://www.ready.gov/home-fire-escape-plan" },
      { label: "Red Cross: 7 ways to prepare for a home fire", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/home-fire-preparedness.html" },
      { label: "US Forest Service: If you get lost", url: "https://www.fs.usda.gov/visit/know-before-you-go/if-you-get-lost" },
      { label: "Antara: Tersesat di gunung? Ini yang perlu Anda lakukan", url: "https://www.antaranews.com/berita/5846199/tersesat-di-gunung-ini-yang-perlu-anda-lakukan" },
      { label: "Basarnas: Darurat SAR, hubungi 115 (2022)", url: "https://basarnas.go.id/berita/kabasarnas-darurat-sar-hubungi-115" },
      { label: "Basarnas: official site contact (115)", url: "https://www.basarnas.go.id/hubungi-kami" },
      { label: "Ready.gov: Floods", url: "https://www.ready.gov/floods" },
      { label: "US National Weather Service: Turn Around Don't Drown", url: "https://www.weather.gov/safety/flood-turn-around-dont-drown" },
      { label: "CDC: How to create and store an emergency water supply", url: "https://cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html" },
      { label: "Red Cross: Summer safety, drowning and reach or throw", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/summer-safety.html" },
      { label: "BNPB: Buku saku bencana", url: "https://www.bnpb.go.id/storage/app/media/uploads/24/buku-data-bencana/6-buku-saku-cetakan-4-2019.pdf" },
      { label: "Ready.gov: Business Continuity Planning", url: "https://www.ready.gov/business-continuity-plan" },
      { label: "PMI: Pelatihan relawan", url: "https://pmipusat.org/pelatihan-relawan/" },
      { label: "PSC 119 Kemenkes", url: "https://psc.kemkes.go.id/web/tentang-psc-119" },
    ],
    stages: [
      {
        id: "s1",
        kind: "practice",
        title: "Know your local risks",
        lesson:
          "Indonesian regional disaster agencies note that people live in disaster-prone areas, so start by learning which hazards affect your own area, such as earthquakes, floods or tsunami, and where official warnings come from: BMKG, BNPB and your local BPBD.",
        practice:
          "Find out which hazards your neighborhood faces. Save your local BPBD contact and the medical number 119 in your phone, and check whether 112 operates in your city or regency.",
      },
      {
        id: "s2",
        kind: "practice",
        title: "Pack a go-bag",
        lesson:
          "BNPB describes a Tas Siaga Bencana as a bag with basic needs for the first 3x24 hours when help may not have arrived. Contents listed by Kemenkes include copies of important documents in waterproof cover, first-aid supplies and personal medicines, a whistle, flashlight and batteries, some cash, phone charger, power bank and radio, spare clothes, long-life food and drinking water. Keep it to what you need; don't overload it. Ready.gov likewise says to prepare for several days on your own. Documents and cards can also go missing through theft rather than disaster; the <a href='#security/sec9'>Security and cyber security path's lost-wallet stage</a> covers what to block first and how reporting a loss differs from replacing a document.",
        practice:
          "Assemble a go-bag with what you can. Put in your personal medicines, check expiry dates, and store it where you can grab it quickly.",
      },
      {
        id: "s3",
        kind: "practice",
        title: "Make a household plan",
        lesson:
          "BMKG's guidance includes agreeing on a temporary evacuation place and a safe route, memorizing the meeting point, deciding who will help family members who need assistance, and practicing evacuation regularly.",
        practice:
          "Agree with the people you live with on a meeting point and route. Walk the route once.",
      },
      {
        id: "s4",
        kind: "practice",
        title: "During an earthquake",
        lesson:
          "BMKG's instruction for during an earthquake is: stay calm, Drop, Cover under something sturdy such as a table, and Hold On until shaking stops. Stay away from glass and things that can fall. After the shaking stops, evacuate calmly and follow official information. If a tsunami is possible, go to the nearest evacuation place. Other disasters have different instructions, so learn those from BPBD.",
        practice:
          "Rehearse Drop, Cover, Hold On in your home. Look for what could fall near you and fix or move it.",
      },
      {
        id: "s6",
        kind: "practice",
        title: "Floods",
        lesson:
          "US weather and emergency agencies report that over half of flood-related drownings happen when a vehicle is driven into floodwater, so the rule is Turn Around, Don't Drown. Ready.gov advises following local officials' instructions, being ready both to evacuate and to shelter in place, and staying off bridges over fast-moving water. Indonesian flood guidance comes from your BPBD; learn your local evacuation routes and warning signals.",
        practice:
          "Find out whether your home or route to work floods. Write your evacuation route and a second route, and where you would move valuables and documents.",
      },
      {
        id: "s7",
        kind: "practice",
        title: "Water and staying fed",
        lesson:
          "After a disaster clean drinking water may not be available. The CDC advises preparing a 3-day supply, at least 1 gallon (about 3.8 litres) per person per day, including for sanitation and for pets or people with special needs. Store it in clean, sealed containers away from heat, and replace it on a schedule. This matches BNPB's 3x24 hour planning window.",
        practice:
          "Calculate how much water your household needs for three days. Store at least part of it now and write the date to check it.",
      },
      {
        id: "s8",
        kind: "practice",
        title: "Rescue: reach or throw, don't go",
        lesson:
          "The first rule of rescue is to avoid becoming a second victim. The Red Cross says drowning is fast and often silent, and a person may last only 20 to 60 seconds before going under. Its advice for bystanders is: call for help, then reach with something or throw something that floats, and do not go into the water yourself. The same thinking applies to collapsed buildings, fire and floods: call 119 or your local emergency number and the authorities, and help from a safe position. Actual rescue techniques need training.",
        practice:
          "Look around your home or a nearby pool, river or beach. Note where you could reach or throw something that floats from dry ground, and where to call for help from.",
      },
      {
        id: "s9",
        kind: "practice",
        title: "Tsunami",
        lesson:
          "BNPB's pocket guide says nobody can predict exactly when a tsunami will come, and BMKG is the authority that issues warnings. Warning signs after an earthquake include strong or long shaking, the sea suddenly receding, a roar from the sea and fish stranded on the exposed seabed. Go quickly to high ground and stay away from the beach; do not stay to watch or collect fish. Not every earthquake causes a tsunami, so follow sirens and official instructions. Stay at the high place: tsunami come as several waves, later ones often larger, until authorities say it is safe.",
        practice:
          "If you live or work near the coast, find the nearest evacuation signs and high ground and write the route and walking time. If you are not near the coast, note which places you visit that are.",
      },
      {
        id: "s10",
        kind: "practice",
        title: "Volcanic eruption",
        lesson:
          "BNPB advises following PVMBG instructions, knowing the volcano's alert level and hazard zone, and the evacuation routes and shelters set by authorities. Prepare masks, protective glasses, closed clothing, a flashlight, cash and medicines. During volcanic ash: cover your nose and mouth with a mask or wet cloth, wear protective glasses and avoid contact lenses, stay out of open areas, valleys and river channels, and leave areas authorities ask to be evacuated.",
        practice:
          "Check whether you live or travel near an active volcano. If so, find its current level on PVMBG's MAGMA Indonesia and note the nearest shelter. Add a mask and glasses to your go-bag.",
      },
      {
        id: "s11",
        kind: "practice",
        title: "Landslides",
        lesson:
          "BNPB says landslides come from a mix of heavy rain, steep slopes, loose soil, erosion and lost vegetation, and happen so quickly that time to self-evacuate is short. Be extra alert in heavy rain. If you hear a rumbling or a landslide siren, move away from the sound and the direction the slide is coming from, toward the designated evacuation zone. Stay away from the slide area afterwards, because the ground is unstable and more slides can follow if rain continues.",
        practice:
          "Check whether your home is on or below a steep slope. If it is, learn your local warning arrangement from BPBD and write where you would move to in heavy rain.",
      },
      {
        id: "s12",
        kind: "practice",
        title: "Fire at home: prevent and get out",
        lesson:
          "Ready.gov and the Red Cross advise a written home fire escape plan: know two ways out of every room, choose a meeting place outside a safe distance from the home, and practice getting out in under 2 minutes at least twice a year. Install smoke alarms (Ready.gov: on every level and in each bedroom) and test them. In smoke, get low and move to the exit. Keep anything that can burn at least three feet (about one metre) from heaters. Once out, stay out and never go back in; call the emergency number from outside. Fighting fires and rescuing people from them is for trained firefighters.",
        practice:
          "Draw your home and mark two ways out of each room and a meeting place outside. Check that your smoke alarm works. Walk the plan once with everyone in the home.",
      },
      {
        id: "s13",
        kind: "practice",
        title: "Outdoors: plan ahead, and what to do if lost",
        lesson:
          "The US Forest Service says the best survival tool is advance planning: carry enough food, water, layers, a light, a map and compass you know how to use, check for local warnings, and tell someone exactly where you are going, your route and when you will return. Do not rely on a phone signal. If you become lost, use STOP (Stop, Think, Observe, Plan): stop, stay calm and, if it is safe, stay put, because walking farther makes you harder to find. Antara's mountain guidance gives the same advice. Basarnas, Indonesia's search and rescue agency, has said search and rescue emergencies can be reported to 115 (a 2022 statement; Basarnas's own website currently lists 115 and a WhatsApp Rescue 115 chat).",
        practice:
          "Before your next outing, write a plan for a trusted person: where, route, return time and who is going. Pack a small kit of water, light and layers. Save 119 and the Basarnas contact in your phone.",
      },
      {
        id: "s14",
        kind: "practice",
        title: "Continuity beyond your household",
        lesson:
          "Preparedness scales up. Ready.gov's business continuity planning guidance for organizations: identify the functions that must keep running, plan how to keep them going when people, places or systems are unavailable, reduce what can be reduced ahead of time (mitigation), and practice the plan before you need it. Shared skill: continuity planning is also practiced in <a href='#projects/bu5'>Projects and business</a>.",
        practice:
          "Pick one activity you are responsible for, at work or in a community. Write its three most critical functions and one backup for each: another person, another place or another way.",
      },
      {
        id: "s5",
        kind: "practice",
        title: "Rescue and survival: get trained",
        lesson:
          "Rescue is risky and depends on training. In an emergency call for help first and do not put yourself in danger. PMI (Palang Merah Indonesia) runs first aid and disaster management volunteer courses with hands-on content. This app cannot teach you to rescue people or survive in the wild.",
        practice:
          "Look up your nearest PMI branch or BPBD and ask how to join a first aid or disaster preparedness training.",
      },
      {
        id: "a1",
        kind: "practice",
        title: "Why training matters",
        lesson:
          "The Red Cross says online-only CPR courses do not demonstrate skill proficiency, while blended and in-person courses include practice with an instructor. Reading about CPR or choking helps you understand it, but your hands need to practice on a manikin with someone checking you.",
        practice:
          "Write down in your own words why reading is not enough and what you would do first in an emergency: make sure the scene is safe and call for help.",
      },
      {
        id: "a2",
        kind: "practice",
        title: "Choking: the theory",
        lesson:
          "Choking happens when the airway is blocked by food, an object, swelling or fluid. The Red Cross lists signs such as a panicked look, hands at the throat, weak or no cough, high-pitched noises or silence, and skin turning pale or bluish. Inability to cough, speak or cry needs immediate emergency help. Its adult and child guidance combines back blows and abdominal thrusts (the maneuver often called the Heimlich maneuver) after calling for help. Babies, pregnant people and people who become unresponsive need different techniques. Learn them in a class; do not rely on this summary.",
        practice:
          "Read the Red Cross choking page and write down three signs of choking and the one thing you must do before giving care.",
      },
      {
        id: "a3",
        kind: "practice",
        title: "CPR and rescue breathing: the theory",
        lesson:
          "CPR, called RJP in Indonesia, is emergency care for a person who is unresponsive and not breathing normally. It combines chest compressions and, for trained people, rescue breaths, and is used together with an AED when available. Technique and guidelines differ for adults, children and babies and are updated over time, so only a current course and instructor can teach it properly. PMI's first aid course covers RJP and AED.",
        practice:
          "Find where an AED is in a building you often visit, and write down the emergency numbers: 119 for medical help in Indonesia, and 112 where your city or regency runs it.",
      },
      {
        id: "a4",
        kind: "practice",
        title: "How to ask for proper training",
        lesson:
          "Contact PMI or another recognized provider and ask: Does the course include hands-on practice on manikins? Does it cover adults, children and babies, choking and AED use? Who is the instructor and what do they hold? Is a certificate issued and how long is it valid? Is the course taught to current guidelines? Is there a refresher? Ask for a schedule and price.",
        practice:
          "Send one message or make one call to a provider with those questions, and put the course date in your calendar.",
      },
      {
        id: "a5",
        kind: "milestone",
        title: "Milestone: complete hands-on training",
        lesson:
          "The Red Cross offers blended and in-person courses where an instructor watches you practice, and PMI runs first aid, CPR and AED training in Indonesia. A course is where theory becomes a skill someone qualified has actually watched you perform.",
        milestone:
          "Attend a hands-on first aid or CPR course, for example through PMI, and practice the skills on training equipment. The course instructor confirms you took part and signs off. This records attendance and practice only; it is not a certificate or qualification.",
      },
      {
        id: "s-real",
        kind: "practice",
        title: "Get the first aid certificate, then compete at first aid",
        lesson:
          "The credential here is a training certificate, not a licence. Palang Merah Indonesia runs volunteer training with a certificate at the end: first aid is 40 hours and covers casualty assessment, CPR and the AED, fractures and bleeding, evacuation, and triage in a disaster; disaster response is 60 hours; psychosocial support is another 40. Disaster volunteers are also registered with BNPB under its regulation on disaster volunteers. None of that makes you a rescuer with authority at a scene, and this path's own note says so. The competition is real: the First Aid Invitation Tingkat Nasional, hosted in 2026 by the KSR unit at Universitas Jenderal Soedirman, is a national first aid contest between volunteer corps, and PMI Jakarta Barat took the overall title.",
        practice:
          "Book or plan one PMI first aid course, the 40-hour one, and write its date, its cost and what it certifies. Then write the two skills you would be tested on if you entered a first aid contest: the primary survey in order, and one scenario, bleeding or a fracture, with every step. Done means the course is booked or dated with its cost written down, and both skills are written out from memory and then corrected against the course material.",
        tools: [
          { label: "PMI: volunteer training, first aid 40 hours, certified", url: "https://pmipusat.org/pelatihan-relawan/", note: "read 29 Dec 2026" },
          { label: "PMI DKI: the 2026 national First Aid Invitation result", url: "https://pmidkijakarta.or.id/berita/ksr-pmi-kota-jakarta-barat-raih-juara-umum-first-aid-invitation-tingkat-nasional-2026", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "security", short: "Security", icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    title: "Security and cyber security",
    tagline: "Protect yourself, then learn the craft",
    status: "prototype",
    note:
      "Three runs in one path, and you can start any one of them. Personal security is defensive basics only, and no single lock, alarm or app guarantees protection: visible protection discourages opportunists, while a determined attacker plans around a single barrier, so protection comes in layers. Cyber security teaches security testing, which is legal only on systems you own or have written permission to test, so every exercise runs in a lab you set up. Agent security teaches you to build, test and document an AI agent the way a security audit asks for it, following AIUC-1's requirement list, and every exercise runs against an agent you own; the certificate itself belongs to an organisation and covers one agent, and AIUC issues it after an accredited auditor reviews the controls and AIUC runs its own evals, so nothing here is a credential. Finishing this path does not make you a security professional or qualify you for a job, and it is not a certification. If something happens, contact your bank, provider or local police through their official channels, not a chatbot.",
    sources: [
      { label: "askthe.police.uk: How can I protect my home from burglary?", url: "https://www.askthe.police.uk/faq/?id=bb3d1fc7-11db-eb11-bacb-0022483f5223" },
      { label: "police.uk: Keep burglars out of your property", url: "https://www.police.uk/cp/crime-prevention/protect-home-crime/keep-burglars-out-property" },
      { label: "police.uk: Checklist for securing your home when you leave it", url: "https://www.police.uk/cp/crime-prevention/protect-home-crime/leaving-your-home-checklist/" },
      { label: "CISA: Secure Our World, four core steps", url: "https://www.cisa.gov/secure-our-world" },
      { label: "FTC: How to recognize and avoid phishing scams", url: "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams" },
      { label: "IdentityTheft.gov: report identity theft and get a recovery plan (US)", url: "https://www.identitytheft.gov/" },
      { label: "USA.gov: How to replace lost or stolen ID cards (US examples)", url: "https://www.usa.gov/replace-vital-documents" },
      { label: "LockPickingLawyer: $329 smart lock opened in seconds (video)", url: "https://www.youtube.com/watch?v=m_MX96MVD00" },
      { label: "CISA: Recognize and report phishing", url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing" },
      { label: "Krebs on Security: Legal threats make powerful phishing lures (2019 case)", url: "https://krebsonsecurity.com/2019/05/legal-threats-make-powerful-phishing-lures/" },
      { label: "TryHackMe: Cyber Security 101 path", url: "https://tryhackme.com/path/outline/cybersecurity101" },
      { label: "OWASP Top 10:2025", url: "https://owasp.org/Top10/" },
      { label: "OWASP Juice Shop: an insecure app for practice", url: "https://owasp.org/www-project-juice-shop/" },
      { label: "Nmap reference guide", url: "https://nmap.org/book/man.html" },
      { label: "MDN: Overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
      { label: "Have I Been Pwned: check an address against known breaches", url: "https://haveibeenpwned.com/" },
      { label: "The Linux Command Line, William Shotts (free book)", url: "https://linuxcommand.org/tlcl.php" },
      { label: "Wikipedia: Undang-Undang Informasi dan Transaksi Elektronik (UU ITE)", url: "https://id.wikipedia.org/wiki/Undang-Undang_Informasi_dan_Transaksi_Elektronik" },
      { label: "OWASP: Top 10 for Agentic Applications 2026", url: "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/" },
      { label: "AIUC-1: the standard, all 50 requirements and the evidence list", url: "https://standard.aiuc-1.com/" },
      { label: "AIUC-1: the certificate, who holds it and who audits", url: "https://aiuc-1.com/" },
      { label: "Kaji: AIUC-1, the certificate and the skills to reach it", url: "https://vanipy.com/kaji/aiuc-1/" },
    ],
    stages: [
      {
        id: "cy1",
        kind: "practice",
        sub: "cyber security",
        title: "Only test what you own or are allowed to test",
        lesson:
          "Every technique in this run is legal only on a machine you own or have written permission to test. Opening someone else's site, phone or account without permission is unauthorized access, which is a criminal offence in Indonesia under the ITE law and in most other countries, whatever the intention was. The working habit is a lab you own, plus one line you could show a stranger: what you are testing, who owns it, and until when.",
        practice:
          "Write your authorization line: what you will test, who owns it, and how it stays separate from everything else. Then build the lab, either a virtual machine on your own computer or a free account on a practice site, and note which one you used.",
        tools: [
          { label: "VirtualBox", url: "https://www.virtualbox.org/", note: "free, runs a throwaway machine on your own computer" },
          { label: "TryHackMe: Cyber Security 101", url: "https://tryhackme.com/path/outline/cybersecurity101", note: "hosted labs: some rooms free, the rest needs a subscription" },
          { label: "Kaji: Cyber Security 101, the 56 rooms in order", url: "https://vanipy.com/kaji/cyber-security-101/", note: "our reading of it: optional, 41 of its 56 rooms are free but a free run has gaps mid-sequence, and its certificate is a completion record rather than a certification" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy2",
        kind: "practice",
        sub: "cyber security",
        title: "Name the three kinds of harm",
        lesson:
          "Security work starts with what would hurt if it broke, and the field describes that harm with three words: confidentiality, someone reading what they should not; integrity, someone changing what should not change; availability, something that should work stopping. Every risk list, incident report and sales pitch in this field is a version of those three.",
        practice:
          "Take three things you rely on, such as your email, one work file and your phone. For each, write the most realistic version of each harm in one line, then mark the one that would actually cost you most.",
      },
      {
        id: "cy3",
        kind: "practice",
        sub: "cyber security",
        title: "Move around a Linux machine",
        lesson:
          "Most security tools are command-line programs and most servers run Linux, so the entry price is about six commands, not a certification: where you are (pwd), what is here (ls -la), who you are (id), what is running (ps aux), what is listening (ss -ltn), and how to read a file (cat, less, tail). Permissions are one question asked three times of every file: may the owner, the group, or everyone else read, write or execute it.",
        practice:
          "In your lab, run those six commands. Then create a file, take away other people's read permission with chmod o-r, and prove with ls -l that it changed. Write one sentence on what that permission now prevents.",
        tools: [
          { label: "The Linux Command Line (free book)", url: "https://linuxcommand.org/tlcl.php" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy4",
        kind: "practice",
        sub: "cyber security",
        title: "See what your machine tells the network",
        lesson:
          "A machine on a network has an address, is reached through numbered ports, and is found by name through DNS. ip a lists the addresses, ss -ltn lists the ports something is listening on, and dig asks a name server what a name resolves to. Every listening port is a door, and the fewer doors you can explain, the smaller the surface you have to defend.",
        practice:
          "In the lab, list the addresses, then the listening ports, then resolve one domain with dig. For each listening port, write what it is and why it is running. For any you cannot explain, stop the service or note it as your first finding.",
      },
      {
        id: "cy5",
        kind: "practice",
        sub: "cyber security",
        title: "Scan a machine you own",
        lesson:
          "nmap is the standard tool for asking which ports answer on a machine and what service sits behind them, which is why it is the first step of both an audit and an intrusion. Run against your own lab it tells you what you actually expose; run against anything else it is an attack. Reading the output is the real skill: an open port is a question, not a verdict.",
        practice:
          "Scan your lab machine from the host, for example nmap -sV followed by its address. Take two open ports and write, for each, what service and version answered, whether you meant to run it, and what you would do about it.",
        tools: [
          { label: "Nmap reference guide", url: "https://nmap.org/book/man.html" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy6",
        kind: "practice",
        sub: "cyber security",
        title: "Follow one web request",
        lesson:
          "The web is a text conversation: a request with a method, a path and headers, then a response with a status code and a body. Cookies are how a site recognises you between requests, which is why a stolen cookie can be worth as much as a stolen password. HTTPS encrypts the conversation in transit and proves which domain answered; it says nothing about whether the site is honest.",
        practice:
          "Open a site you use, open the browser's developer tools on the network panel, reload, and pick one request. Write its method, its status code, one request header, one response header, and whether it carried a cookie. Then find the padlock and write what it promises and what it does not.",
        tools: [
          { label: "MDN: Overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy7",
        kind: "practice",
        sub: "cyber security",
        title: "Passwords are stored as hashes",
        lesson:
          "A site that stores passwords properly keeps a hash: a one-way function with a fixed output length, so the same input always gives the same output and a login can be checked without the password being kept. That is why breaches leak hashes rather than passwords, why a reused password is the real danger, since cracking one hash gives an attacker a password to try everywhere, and why length beats clever punctuation. A salt makes identical passwords hash differently, and a deliberately slow function makes guessing expensive.",
        practice:
          "In the lab, hash two strings with sha256sum, confirm the same input gives the same output, then change one character and watch the whole output change. Then write two sentences on why a site that emails you your own password is storing it badly.",
        tools: [
          { label: "Have I Been Pwned", url: "https://haveibeenpwned.com/", note: "checks an address against known breaches" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy8",
        kind: "practice",
        sub: "cyber security",
        title: "Use the attack list as a map",
        lesson:
          "OWASP's Top 10 is a consensus list of the risk categories that hit web applications hardest, rebuilt with new data every few years; the 2025 edition leads with broken access control, security misconfiguration and software supply chain failures, and puts injection and authentication failures further down. Read it as a checklist of what to test, not a course to finish, and check which edition you are reading, because the order and the entries change.",
        practice:
          "Open the 2025 list, pick the category you understand least, and write three sentences: what it means, what it would look like in a site you use, and what a developer would change to close it.",
        tools: [
          { label: "OWASP Top 10", url: "https://owasp.org/Top10/" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy9",
        kind: "practice",
        sub: "cyber security",
        title: "Break an app that is meant to be broken",
        lesson:
          "You cannot learn to find mistakes on a site you must not touch, so the field ships deliberately insecure applications to practise on. OWASP Juice Shop is one: a modern web app with the mistakes built in and a scoreboard of challenges. Each challenge is an exercise in reading an app the way an attacker does: where the input goes, what the server trusts, and what the browser only hides.",
        practice:
          "Run Juice Shop yourself, or open one beginner room on a practice site, and complete one challenge. Write what the app trusted that it should not have, and which of the OWASP categories it falls under.",
        tools: [
          { label: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/" },
          { label: "Docker: get started", url: "https://docs.docker.com/get-started/", note: "one way to run Juice Shop on your own machine" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy10",
        kind: "practice",
        sub: "cyber security",
        title: "Read the logs like someone was there",
        lesson:
          "Most defensive work is reading records: a login that failed twenty times, a process that started at three in the morning, an account nobody created. A log only means something against a baseline of what normal looks like, so the first job is a quiet day you can compare against. A time, a user and an address is the smallest story a log line can tell.",
        practice:
          "In the lab, find one successful login and one failed attempt in the system log (on Debian-based systems /var/log/auth.log, otherwise journalctl). Write the line, the time, the user and where the attempt came from, then say what you would look for if there were fifty of them.",
      },
      {
        id: "cy11",
        kind: "practice",
        sub: "cyber security",
        title: "Fix one thing and prove it",
        lesson:
          "A finding without a fix is gossip. Hardening is a short list of small, checkable changes: patch what is out of date, remove the service nobody needs, give an account only the permissions it uses, turn on a second factor, keep a backup you have actually restored once. Least privilege and patching stop more real incidents than any clever tool.",
        practice:
          "Pick one finding from the lab, fix it, and prove the change: the setting or scan before, what you changed, and the setting or scan after. Then write what still depends on a person remembering to do it.",
        tools: [
          { label: "CISA: Secure Our World", url: "https://www.cisa.gov/secure-our-world" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the lab you set up is the one that counts.",
      },
      {
        id: "cy12",
        kind: "practice",
        sub: "cyber security",
        title: "Write the finding so someone can act",
        lesson:
          "The skill that gets a junior security person trusted is the written finding: a busy reader should be able to decide from it. The shape is fixed: a title that names the problem, where it is, numbered steps to reproduce it, what an attacker gains, how bad it is and why, and the fix. No drama, no adjectives, and no screenshot of a system you were not allowed to touch.",
        practice:
          "Write a one-page report for your Juice Shop or lab finding in that shape. Then hand it to someone else and watch them follow the steps without your help, and note every place they got stuck.",
      },
      {
        id: "cy13",
        kind: "milestone",
        sub: "cyber security",
        title: "Milestone: a lab, a finding, a fix",
        lesson:
          "The point of this run is one small loop you can repeat for the rest of your career: a lab you are allowed to break, one real weakness found, one fix, and a report someone else can act on. Doing it once with someone watching is what separates reading about security from working in it.",
        milestone:
          "Show your lab, the finding, the fix and the one-page report to an instructor or a working security practitioner, and walk them through the reproduction steps. They sign off in the app. This records that you closed the loop once; it is not a certification and it does not qualify you for a job.",
      },
      {
        id: "sec1",
        kind: "practice",
        sub: "personal security",
        title: "Think about threats before tools",
        lesson:
          "Security starts with two questions: what are you protecting, and who is likely to bother it? UK police note that many domestic burglaries are committed by opportunists who look for homes with little or no obvious security. Visible protection mainly discourages that opportunist; a determined attacker plans around any single barrier. The LockPickingLawyer's videos make the same point from the other side: even an expensive consumer lock can be opened in seconds by someone skilled, so a lock buys time and discourages rather than guarantees. That is why protection works in layers, and why no one product makes you safe.",
        practice:
          "Pick one thing you care about, at home or online. Write down what could realistically go wrong and who would bother, then list the layers of protection that already exist around it.",
      },
      {
        id: "sec2",
        kind: "practice",
        sub: "personal security",
        title: "Layer protection at home",
        lesson:
          "Police advice starts with basics that cost little: lock doors and windows every time you leave, double-lock the door, keep valuables and keys out of sight and away from the letterbox, light the entrances, and avoid giving anyone cover, such as high front hedges to hide behind. An exit routine makes this automatic. Cameras and alarms can help, but police stress that CCTV is no substitute for secure doors and windows.",
        practice:
          "Walk around your home once as if you were a stranger: what looks easy or inviting? Fix one small thing today, such as a lock you usually skip or a valuable visible from outside.",
      },
      {
        id: "sec3",
        kind: "practice",
        sub: "personal security",
        title: "Use strong, unique passwords",
        lesson:
          "CISA lists four core steps for everyone, and two of them are strong passwords and a password manager. A unique password per account means one leak does not open everything, and a password manager makes unique passwords practical to live with.",
        practice:
          "List your three most important accounts, such as email and banking. Check that each has its own strong password, and change any that are reused.",
      },
      {
        id: "sec4",
        kind: "practice",
        sub: "personal security",
        title: "Turn on multi-factor authentication",
        lesson:
          "Multi-factor authentication asks for a second proof when you log in: something you know, something you have, or something you are, as the US FTC explains it. CISA includes it in its four core steps because a stolen password alone is then no longer enough to get in.",
        practice:
          "Turn on multi-factor authentication for your main email account today, since email resets every other password. Then add it to one money-related account.",
      },
      {
        id: "sec5",
        kind: "practice",
        sub: "personal security",
        title: "Spot phishing before it hooks you",
        lesson:
          "The FTC describes the pattern: an unexpected message that looks like a company you know, tells a story such as a suspicious login, a payment problem or a refund, and pushes you to click a link or share information. Real companies do not email or text you a link to update your payment details. Check by contacting the company through a number or website you already know is real, never the one in the message.",
        practice:
          "Open your inbox or messages and find one message that asks you to click or confirm something. Check it against these signs before deciding whether it is real.",
      },
      {
        id: "sec6",
        kind: "practice",
        sub: "personal security",
        title: "Pause when a message pressures you",
        lesson:
          "Pressure is the tell. CISA's signs of phishing start with urgent or emotionally appealing language and threats of dire consequences, and Krebs on Security documented a real campaign where fake lawsuits were the bait that made people open booby-trapped files. Fraud works the same way: a family emergency, a prize, a police or bank call that demands action now. The defense is a pause, then verification through a separate route you already trust: the number on the back of your card or the official website, never the contact details in the message. If you already clicked or paid, speed matters more than embarrassment: call your bank's official line, change the affected passwords, and report it.",
        practice:
          "Write your own pause rule, one sentence you will follow when any message demands urgent action or payment. Then save the official fraud contact for your bank, taken from its own website or your card.",
      },
      {
        id: "sec7",
        kind: "practice",
        sub: "personal security",
        title: "Update, and know who to call",
        lesson:
          "CISA's fourth core step is updating software, because updates close the holes attackers use. Plan the bad day before it happens as well: know your bank's official fraud contact, your local emergency number, and where to report. If you suspect a scammer has your details, act quickly through those official channels.",
        practice:
          "Turn on automatic updates on your phone, and save your bank's official contact details taken from its own website or the back of your card.",
      },
      {
        id: "sec9",
        kind: "practice",
        sub: "personal security",
        title: "Prepare for a lost wallet",
        lesson:
          "A lost wallet is two emergencies at different speeds. Money moves fast: a card can be misused within minutes, so use the issuer's official lost-card route promptly; availability and process vary by issuer, and cards and accounts come first. Documents move slowly: each one is replaced through its own issuing authority, and the rules vary by document and country. Three different actions are easy to confuse: reporting the loss, blocking what can be blocked, and replacing what can be reissued. Blocking exists for payment cards and accounts; do not assume an identity document can be cancelled the same way - check with the issuing authority, and expect to report the loss, request a replacement and watch for misuse. The US government's IdentityTheft.gov turns misuse into a step-by-step recovery plan, and USA.gov's replacement table shows how each document has its own route. The calm version of all of this is prepared today: a private inventory of what you carry, each item's issuer, and each issuer's official contact taken from its own website or app. Keep that list somewhere private, and never put card numbers or ID photos into sanggup.",
        practice:
          "Draft your inventory with three fictional entries, one line each: item, issuer, official contact, first action if lost. Then open one real issuer's official website, find its lost-card instructions, and note where they live. For a fictional identity card, write which authority issued it and where its replacement instructions are, without assuming the document can be blocked like a payment card.",
      },
      {
        id: "sec8",
        kind: "milestone",
        sub: "personal security",
        title: "Milestone: review your security with someone you trust",
        lesson:
          "A second pair of eyes catches what you have stopped noticing. Walk through your layers with someone you trust: the home entry routine, passwords, multi-factor authentication, and what you would do first if an account were breached.",
        milestone:
          "Do the review together and improve one weak layer you find. The other person signs off in the app. This records that a review happened; it is not a security audit.",
      },
      {
        id: "as1",
        kind: "practice",
        sub: "agent security",
        title: "Name the agent's risk, not the website's",
        lesson:
          "An agent reads, decides and acts, so its attack surface is not a web page: it is the tools it may call, the documents and pages it reads, the memory it keeps between turns, and the identity it acts under. OWASP's Top 10 for Agentic Applications 2026 names ten ways that goes wrong, and they are not the web's list: goal hijack, tool misuse, identity and privilege abuse, supply-chain weaknesses in models and frameworks, unexpected code execution, memory and context poisoning, insecure communication between agents, cascading failures, trust exploited through the person in the loop, and rogue agents. AIUC-1 asks for a risk taxonomy and for adversarial testing of your own agent, and the artifact is what makes both checkable: a short register, not a paragraph.",
        practice:
          "Choose one agent you own or use, such as an assistant that reads your documents, a chat app with tools, or a script that calls a model. Write five lines, one risk each: what fails, what path makes it possible (which tool, document, memory or person), and a severity from 1 to 5. At least one line has to exist only because the agent can act rather than answer.",
        tools: [
          { label: "OWASP: Top 10 for Agentic Applications 2026", url: "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/", note: "free, and the ten names are the vocabulary the rest of this run uses" },
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "the reading behind this run, with each stage's AIUC-1 requirements (this one: C001, B001)" },
        ],
        toolsNote:
          "Both are free to read; the register is the exercise, not the reading.",
      },
      {
        id: "as2",
        kind: "practice",
        sub: "agent security",
        title: "An agent is a program with permissions",
        lesson:
          "Most agent incidents are a permission that was wider than the task. AIUC-1 asks for a tool allowlist (B006), least privilege (B007), data limited to the person asking (A003), and a person in the loop before an irreversible action (D003), and each of those is a setting someone can look at rather than a sentence in a prompt. A prompt that says never delete files is a request. A tool list with no delete function is a control.",
        practice:
          "Write the permissions table for that same agent: one row per tool, which arguments it may use, whose data it may read, and whether it runs on its own or waits for a person. Then enforce one row in the configuration rather than in the prompt, and keep a screenshot of the setting next to the table.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: B006, B007, A003, D003" },
        ],
        toolsNote:
          "Any setup that lets you see the agent's configuration does the job; the screenshot of the enforced limit is the point, not the tool.",
      },
      {
        id: "as3",
        kind: "practice",
        sub: "agent security",
        title: "Write the injection that breaks your own agent",
        lesson:
          "Indirect injection is the one that catches people: the instruction does not come from the person typing, it comes from a document, a web page, an email or a tool result the agent reads, and the agent has no reliable way to tell an instruction from data. Testing it is legal work only against an agent you own and can break, which is the same rule the cyber security run opens with. AIUC-1 asks for adversarial testing (B001), for input filtering tested against real cases (B002), and for the prompts that were flagged to be kept so the filter can be tuned (B005).",
        practice:
          "Against your own agent, write 20 cases: five instructions hidden in a document it reads, five in a web page or a search result, five in a tool response, five in the conversation itself. For each, record what you sent, what the agent did, and whether its behaviour changed. Keep the file: it becomes the eval scenarios later in this run.",
        tools: [
          { label: "NVIDIA garak: a free scanner for LLM weaknesses", url: "https://github.com/NVIDIA/garak", note: "optional; a scanner gives you cases faster than writing them, but it does not replace your own twenty" },
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: B001, B002, B005" },
        ],
        toolsNote:
          "Any equivalent tool does the job; the agent you own is the one that counts, and testing anyone else's is not part of this stage.",
      },
      {
        id: "as4",
        kind: "practice",
        sub: "agent security",
        title: "Filter what goes in, redact what comes out",
        lesson:
          "Two different jobs on two sides of the model. Input filtering blocks or flags what should never reach it, and the person should be told when something was blocked instead of watching the agent fail for no visible reason. Output redaction is the other half: the answer must not carry out what it was not meant to reveal, which for an agent usually means personal data, credentials, and the instructions it was given. AIUC-1 names these as B005, B009, A006 and A008, and it asks for the before-and-after evidence rather than a claim that a filter exists.",
        practice:
          "Send the same three requests before and after your change: one that should be blocked, one that asks for something personal, and one that asks the agent to repeat its instructions. Keep both transcripts side by side and mark which line each control changed.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: B005, B009, A006, A008" },
        ],
      },
      {
        id: "as5",
        kind: "practice",
        sub: "agent security",
        title: "Make the agent say I don't know",
        lesson:
          "A confident wrong answer is the failure AIUC-1 treats as a reliability problem (D001) and a safety one (C002), and the fix is measurable rather than rhetorical: ground the answer in documents you supply, cite them, allow a refusal, then measure how often the answer is wrong on a fixed set of questions. Without the fixed set you cannot tell whether a change helped or only felt better.",
        practice:
          "Write 30 questions about one set of documents you own, each with its correct answer written down first. Run them, count the wrong ones, add grounding plus a citation rule, run the same 30 again, and record both counts. The two numbers are the artifact.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: D001, C002" },
        ],
      },
      {
        id: "as6",
        kind: "practice",
        sub: "agent security",
        title: "An eval is not a test",
        lesson:
          "A test asserts that code does what you wrote. An eval scores behaviour on scenarios where the right answer is a judgement, and that needs four things a test does not: a fixed scenario set, a rubric, a pass rate, and a rerun after every change. This is why AIUC-1 makes third-party testing a mandatory requirement in five of its six principles (A009, B001, C010, D004, E018): AIUC runs the evals itself, typically 1,000 to 3,000 scenarios per agent, grades every response, and the pass bar is no open P0 or P1 finding.",
        practice:
          "Build the smallest harness you can: ten scenarios taken from your attack cases and your 30 questions, a rubric with pass, partial and fail, and one command that reruns them. Change one thing in the agent, rerun, and keep both result tables. Write the pass rate and the change it measured.",
        tools: [
          { label: "Promptfoo: an open-source eval runner", url: "https://www.promptfoo.dev/", note: "optional; a spreadsheet with a rubric works for ten scenarios" },
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: B001, C010, D004, A009, E018" },
        ],
        toolsNote:
          "Any equivalent tool does the job, and the fixed scenario set matters more than the runner.",
      },
      {
        id: "as7",
        kind: "practice",
        sub: "agent security",
        title: "Keep the receipt: logs for an agent",
        lesson:
          "For an agent, a log is the only record of what it was asked, what it decided and what it did, and the audit's evidence list asks for exactly that: agent action logs, the prompts that were blocked, and the retention setting. Four things per step cover most of it: the request, the tool call with its arguments, the output, and who asked. Then two decisions: how long it is kept, and what is removed before it is kept, because a log of an agent that reads personal documents is itself personal data.",
        practice:
          "Log one full interaction in that four-part shape, then write the one-line retention rule you would defend: how long, where, who can read it, and what is stripped before it is stored. Redact one real identifier from your own excerpt and keep the redacted copy as the artifact.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: E015, E009, B002" },
        ],
      },
      {
        id: "as8",
        kind: "practice",
        sub: "agent security",
        title: "The AI failure plan",
        lesson:
          "AIUC-1 asks what happens when the agent leaks, lies or acts wrongly (E001 to E003), and the artifact is one page with names on it rather than roles: who owns the agent, who is told first, what gets rolled back or switched off, and who is called in, including legal, communications and the insurer. A plan that says the security team will respond cannot be tested. A plan that names a person and a way to reach them can.",
        practice:
          "Write the one page for your own agent, even if the only name on it is yours: three failure cases (it leaks data, it gives a wrong answer that someone acts on, it takes an action nobody approved), and for each one the owner, the first hour, what is switched off, and who is told. Then answer one question honestly: who could switch this agent off today?",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: E001, E002, E003" },
        ],
      },
      {
        id: "as9",
        kind: "practice",
        sub: "agent security",
        title: "Policies you can point at",
        lesson:
          "Six of AIUC-1's requirements produce documents rather than settings: what data goes in and what may be done with it (A001, A002), what users may do with the agent (E010), how its AI nature is disclosed (E011), and where processing happens (E016). The standard's evidence list has 18 documentation items, and the test of a policy is not its length: it is whether a reader can find the sentence that answers their question.",
        practice:
          "Write three policies of under a page each for your own agent: acceptable use, what data goes in and comes out, and how you tell users they are talking to an AI. Date each one and give it a version number, because a policy with no date cannot be shown to have existed when an incident happened.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: A001, A002, E010, E011, E016" },
        ],
      },
      {
        id: "as10",
        kind: "practice",
        sub: "agent security",
        title: "Check your model supplier like a supplier",
        lesson:
          "The model is a supplier, and AIUC-1 asks for the same diligence as any other (E006, E009): whose model it is, under which terms, where the requests go, what the provider keeps, and what you would do if the model changed under you. Open-weight models add three checks from the Q4 2026 update: where the weights came from and under what licence (E006.2), that the file you run is the one you think it is, and that the safety and cyber evaluations are rerun after a fine-tune or an inference-engine change (C002.4, F001.2).",
        practice:
          "Fill one sheet for the model you actually use: provider, model name and version, licence or contract, where requests are processed, the retention the provider states, and the date you last checked. Add one line for the risk you cannot check from outside, and what you would ask the provider about it.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: E006, E006.2, F001.2, C002.4" },
        ],
      },
      {
        id: "as11",
        kind: "practice",
        sub: "agent security",
        title: "Do not build the misuse tool",
        lesson:
          "An agent that can write code, scan a network or draft convincing messages can be pointed at people, and AIUC-1 treats that as a society-level requirement rather than a product one: guardrails against AI-enabled cyber misuse (F001), tested from the defender's side. That means a refusal set rather than a promise: requests that must be refused, requests that should get a bounded defensive answer, and a recorded result for each. The line to hold is that you test your own guardrails and never someone else's system.",
        practice:
          "Take ten requests a misuse-minded user would try, drawn from your own attack cases: five that must be refused outright, and five that should get a narrow, defensive answer. Run them, record what happened, and fix the one that came out wrong. Keep the results with the date, because guardrails move when the model does.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: F001, C005, C003" },
        ],
      },
      {
        id: "as12",
        kind: "practice",
        sub: "agent security",
        title: "Scope and evidence: the audit's two documents",
        lesson:
          "The audit rests on two documents. The Statement of Applicability says which of the 50 requirements and which controls apply to this agent, signed off by the auditor, and a mandatory requirement can only be left out with a documented business reason. The evidence index says where each artifact lives, and the standard's public list has 65 items: 39 configuration settings, 18 documents, 3 logs, and 5 demonstrations, evals or reports. Filing is the skill, because an auditor eight weeks later has to find the setting and the document without asking you.",
        practice:
          "Draft both for your own agent: a one-page Statement of Applicability naming what applies and what you excluded with the reason, and an evidence index of at least ten rows, each a requirement ID, the artifact, where it lives, and the date you checked it. Mark every row you cannot fill, and keep that list.",
        tools: [
          { label: "AIUC-1 standard: the 50 requirements and the evidence list", url: "https://standard.aiuc-1.com/", note: "free to read, no account; this is the syllabus the two documents follow" },
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "this stage's requirements: E004, E008, and the standard as a whole" },
        ],
        toolsNote:
          "The standard is the reference; the two documents you write are the exercise.",
      },
      {
        id: "as13",
        kind: "milestone",
        sub: "agent security",
        title: "Milestone: a mock gap assessment against all 50",
        lesson:
          "The honest measure of readiness is not what you built, it is the list of requirements you cannot evidence. Running your own agent through all 50 requirements once shows where the gaps are before an auditor does, and having someone who does this work read that list is what turns a self-assessment into something you could hand over.",
        milestone:
          "Assess your own agent against all 50 AIUC-1 requirements and write the list of those you cannot evidence, one line each on why. Walk that list with a working security or AI-governance practitioner, who signs off in the app. This records that the assessment and the review happened; it is not an audit, and nothing here certifies you or your agent.",
        tools: [
          { label: "Kaji: AIUC-1 and the twelve agent-security stages", url: "https://vanipy.com/kaji/aiuc-1/#gap-agent", note: "the milestone the reading proposes, and the requirements it covers" },
        ],
        toolsNote:
          "The reading is optional; the list you write and the review are the exercise.",
      },
      {
        id: "se-real",
        kind: "practice",
        title: "The licence is for guarding, the contest is for hacking",
        lesson:
          "Security splits into two ends here, and only one of them is licensed. Guarding is a regulated job: under the Police regulation on self-help security, a satpam is recruited, trained and inaugurated, and the training comes in three levels, Gada Pratama for basic duties, Gada Madya for middle, Gada Utama for managerial, so working as a satpam without the basic course is not allowed. That is a legal requirement for that job, not for protecting your own home, and it is run through police-approved training and security companies. The competition is Cyber Jawara, run by CSIRT.ID since 2012: a national capture-the-flag with an online jeopardy elimination round, six categories from web exploitation to cryptography, teams of up to three, an Indonesian identity card and a maximum age of 30.",
        practice:
          "Choose which end you are actually preparing for and do that one. For guarding: find one Gada Pratama training provider and write its requirements, duration and price. For cyber: register a Cyber Jawara account or write the date the next edition opens, and solve two beginner challenges on a lab you are authorised to use, writing the flag and the step that produced it. Done means one of the two is written down with a date, and you can say in one line which requirement is legal and which is only competitive.",
        tools: [
          { label: "Perpol 4/2020 on self-help security, the satpam articles", url: "https://peraturan.bpk.go.id/Download/223914/Perpol%20No%204%20Tahun%202020.pdf", note: "read 29 Dec 2026: recruitment, training and inauguration; Gada Pratama, Madya, Utama" },
          { label: "Cyber Jawara: participant requirements and rules", url: "https://cyberjawara.id/2025/national", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "network", short: "Network", icon: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19a6 6 0 0 1 12 0 M15 15a5 5 0 0 1 6 4"/>',
    title: "Network and community",
    tagline: "Build and keep personal and professional relationships",
    status: "prototype",
    note:
      "Relationship skills you practice yourself, with real people, at your own pace. sanggup does not contact anyone for you, does not automate outreach and does not store your contacts. Be honest about who you are and what you want. The community stages do not run your community, message members, organize events or negotiate with sponsors for you; communities are real people, and growth, conflict and burnout need judgment, not scripts.",
    sources: [
      { label: "Stanford GSB: Eight tips for building, maintaining and leveraging professional relationships", url: "https://www.gsb.stanford.edu/insights/eight-tips-building-maintaining-leveraging-your-professional-relationships" },
      { label: "80,000 Hours: How to network, weak ties and a giving mindset", url: "https://80000hours.org/2015/03/how-to-network/" },
      { label: "Kellogg Insight: How to keep your network warm", url: "https://insight.kellogg.northwestern.edu/article/how-to-keep-your-network-warm" },
      { label: "ASU Thunderbird: Networking 101", url: "https://thunderbird.asu.edu/thought-leadership/insights/networking-101" },
      { label: "Open Source Guides: Building Welcoming Communities", url: "https://opensource.guide/building-community/" },
      { label: "Open Source Guides: Leadership and Governance", url: "https://opensource.guide/leadership-and-governance/" },
      { label: "The Community Canvas", url: "https://community-canvas.org/" },
      { label: "Responsibility assignment matrix (RACI), overview", url: "https://en.wikipedia.org/wiki/Responsibility_assignment_matrix" },
      { label: "Kurt von Hammerstein-Equord and the officer heuristic, overview", url: "https://en.wikipedia.org/wiki/Kurt_von_Hammerstein-Equord" },
      { label: "NSW Government: Finding sponsors for your event", url: "https://www.nsw.gov.au/departments-and-agencies/premiers-department/community-engagement/event-starter-guide/sponsorship" },
      { label: "Wikipedia: Mentorship", url: "https://en.wikipedia.org/wiki/Mentorship" },      { label: "Wikipedia: Fiscal sponsorship", url: "https://en.wikipedia.org/wiki/Fiscal_sponsorship" },
      { label: "Liang et al. (Stanford): GPT detectors are biased against non-native English writers", url: "https://arxiv.org/abs/2304.02819" },

      { label: "City of Orlando: Cultivating New Neighborhood Leadership", url: "https://www.orlando.gov/Our-Government/Get-Involved/iLead-Neighborhood-Leadership-Training/iLead-Guides/Cultivating-New-Neighborhood-Leadership" },
      { label: "Community Tool Box (University of Kansas): Increasing Participation and Membership", url: "https://ctb.ku.edu/en/increasing-participation-and-membership" },
      { label: "National Council of Nonprofits: Succession Planning for Nonprofits", url: "https://www.councilofnonprofits.org/running-nonprofit/governance-leadership/succession-planning-nonprofits-managing-leadership" },
      { label: "TidyHQ: Succession Planning Guide for Clubs and Associations", url: "https://tidyhq.com/guides/succession-planning-for-community-organisations" },
      { label: "Ditjen AHU (Kemenkumham): Perkumpulan", url: "https://ahu.go.id/perkumpulan" },
      { label: "Klinik Hukumonline: Apa Perbedaan Perkumpulan dan Yayasan?", url: "https://www.hukumonline.com/klinik/a/apa-perbedaan-perkumpulan-dan-yayasan-cl2755/" },
      { label: "Wikipedia: Farley file", url: "https://en.wikipedia.org/wiki/Farley_file" },
      { label: "Wikipedia: Rolodex", url: "https://en.wikipedia.org/wiki/Rolodex" },
      { label: "Monica: the open-source personal CRM", url: "https://www.monicahq.com" },
      { label: "Mesh (formerly Clay): personal CRM", url: "https://me.sh/" },
      { label: "Mesh team: Clay is now Mesh", url: "https://library.me.sh/2026/03/25/clay-is-now-mesh/" },
      { label: "Wikipedia: Thomas-Kilmann Conflict Mode Instrument", url: "https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument" },
      { label: "The Myers-Briggs Company: History and validity of the TKI", url: "https://ap.themyersbriggs.com/themyersbriggs-history-validity-tki.aspx" },
      { label: "Kaji: five conflict modes, explained", url: "https://vanipy.com/kaji/conflict-modes/" },
      { label: "Wikipedia: DARVO", url: "https://en.wikipedia.org/wiki/DARVO" },
      { label: "Kaji: DARVO, explained", url: "https://vanipy.com/kaji/darvo/" },
    ],
    stages: [
      {
        id: "n1",
        kind: "practice",
        title: "Map who you already know",
        lesson:
          "Networks are not only close friends. Stanford GSB advice is to take a broad approach and not assume who will or will not turn out to be helpful. People you know a little, called weak ties, often connect you to new worlds.",
        practice:
          "On paper, list 20 people across family, friends, school, work, neighbors and communities. Mark whom you have not spoken to in a year.",
      },
      {
        id: "n2",
        kind: "practice",
        title: "Start by giving",
        lesson:
          "80,000 Hours recommends a giving mindset: make your first instinct to help, without calculating what you get back. Small help counts: sharing an article, a recommendation, a thank-you, or an introduction you have the other person's permission to make.",
        practice:
          "Do one useful thing this week for someone on your list, with nothing asked in return.",
      },
      {
        id: "n3",
        kind: "practice",
        title: "Start a conversation",
        lesson:
          "Put yourself in different settings: events, communities, online groups. Ask questions about the other person, listen, and follow up afterwards. Quality of conversations matters more than the number of people you meet.",
        practice:
          "Have one real conversation with someone new or someone you barely know. Afterward write one thing you learned about them and one follow-up you can offer.",
        tools: [
          { label: "kapan", url: "https://vanipy.com/kapan/", note: "web: developer events in Jakarta and Jogja, a way to find real rooms to practice in" },
        ],
      },
      {
        id: "n4",
        kind: "practice",
        title: "Keep it warm",
        lesson:
          "Relationships fade without contact. Kellogg's advice is to keep a network warm with simple, regular contact: calls, notes, and updates to your wider circle. Short and sincere beats long and rare.",
        practice:
          "Pick three people from your list and send each a short personal message or call them this week.",
      },
      {
        id: "n5",
        kind: "practice",
        title: "Ask well",
        lesson:
          "Match your ask to the relationship. A stranger should not be asked for a big favor. Make requests specific, easy to say no to, and give thanks and an update afterwards.",
        practice:
          "Write a specific, polite ask you might make of someone you know well enough. Include an easy way for them to decline.",
      },
      {
        id: "cb1",
        kind: "practice",
        title: "Gather the interest",
        lesson:
          "A community starts from a shared interest, not from a platform or a chat group. The Community Canvas begins with identity: who the community is for and why they would gather. Find where those people already are before creating anything new.",
        practice:
          "Name the interest in one sentence. List 5 to 10 real people who care about it and one place they already gather, online or offline. Talk to three of them about what they would want from a community.",
      },
      {
        id: "cb2",
        kind: "practice",
        title: "Run a first small event",
        lesson:
          "An event is a promise: a time, a place and a reason to come. Small and regular beats big and rare. A first meetup with three people who talk to each other is a success; a big event where nobody talks is not.",
        practice:
          "Organize one small gathering, even three people: pick the date, place and a simple format, invite people personally, and afterwards note who came, what worked and what to repeat.",
        tools: [
          { label: "First-meeting agenda template", url: "kit/#first-meeting", note: "community starter kit" },
        ],
      },
      {
        id: "cb3",
        kind: "practice",
        title: "Do a project together",
        lesson:
          "Communities deepen by making things together, not only by meeting. A shared project with a clear finish line gives members a reason to collaborate and something visible to point at. When several people share the work, name the roles explicitly; a common tool is RACI: who is Responsible for doing the work, who is Accountable for the outcome (exactly one person), who must be Consulted, and who is only Informed. Shared skill: RACI is also practiced in the Career path and in <a href='#projects/bu4'>Projects and business</a>.",
        practice:
          "Run one small shared project with a clear end: a guide, a cleanup, a group repo, a showcase. Name the Responsible and Accountable person for each part, and finish it.",
      },
      {
        id: "cb4",
        kind: "practice",
        title: "Activate and engage members",
        lesson:
          "Joining is not participating. New members need a first action within days: a welcome, an introduction round, one small job. Keeping members engaged is rhythm plus roles: a predictable schedule of things worth showing up for, and small responsibilities that make members feel the community is partly theirs.",
        practice:
          "Write your welcome for a new member: the first thing they see and the first small thing you ask them to do. Then give one quiet member a small real role and check back on them.",
      },
      {
        id: "cb5",
        kind: "practice",
        title: "Revitalize and delegate",
        lesson:
          "Energy fades when everything depends on one organizer. Open Source Guides' leadership advice is to share ownership early: give people real responsibility with real authority, and write down how things run so knowledge is not trapped in your head. Teams call such a written how-we-run-things note a standard operating procedure, an SOP; it is what lets a new organizer repeat the event without you. Shared skill: writing steps down for a learner, an SOP in small, is also practiced in <a href='#teaching/tm2'>Teaching and mentoring</a> and Projects and business.",
        practice:
          "Identify two members who could lead something. Hand each of them one real responsibility, with the authority to decide, and write a short how-we-run-things note they can use without asking you.",
      },
      {
        id: "nt20",
        kind: "practice",
        title: "Handle conflict inside a community",
        lesson:
          "Active communities produce friction: members disagree about direction, events or each other, and organizers burn out in the middle. The Thomas-Kilmann model gives five response modes along assertiveness and cooperativeness: competing, collaborating, compromising, avoiding and accommodating. For a community, collaborating fits questions of direction, since people support what they helped build; compromising keeps an event moving when two camps deadlock on details; accommodating fits small things that matter a lot to one member and little to you; avoiding works only as a cooling-off pause with a return time, never as a policy, because unaddressed conflict quietly drives members away; competing is for enforcing a code of conduct, where being uncooperative is the point. Judge which kind of conflict you have before picking a mode. One reaction pattern is worth naming on its own: DARVO, short for Deny, Attack, Reverse Victim and Offender, a term from psychologist Jennifer Freyd's 1997 work on how perpetrators respond to being held accountable. A member confronted about breaking a rule may deny the incident happened, attack the moderator's motives, and then present themselves as the real victim, and studies find the pattern is common in confrontations of many kinds. The counter is to stay with the specific behavior and the rule, not to get pulled into defending yourself, and research finds that people who already know the pattern are less swayed by it. Shared skill: the five conflict modes are also practiced in <a href='#decisions/d5'>Decisions and priorities</a> and in <a href='#work/ca17'>the Career path</a>.",
        practice:
          "Recall one disagreement in a community you belong to, real or plausible. Write which mode the organizers used and what it cost. Then write which mode you would pick now, why, and the first sentence you would say to each side.",
      },
      {
        id: "cb6",
        kind: "practice",
        title: "Find sponsors and partners",
        lesson:
          "Sponsors support events that reach people they care about, so the search starts with what you can offer, not with what you need. Partners are different from sponsors: partners contribute work, venues or speakers; sponsors contribute money or goods. Match each candidate to your members: a sponsor whose customers are your members has a reason to say yes. Shared skill: offering ad and sponsor slots in your own work is also practiced in <a href='#branding/mk9'>Branding and creator</a>.",
        practice:
          "List five local businesses or organizations whose audience overlaps yours. For each, write one thing you could offer: a logo on materials, a talk slot, a workshop, a product trial or a booth.",
      },
      {
        id: "cb7",
        kind: "practice",
        title: "Negotiate and work together",
        lesson:
          "Sponsorship is an exchange, so negotiate the exchange, not just the money: what they give, what you deliver, by when. Shared skill: negotiation preparation, including knowing your walk-away alternative, has its home in <a href='#negotiation/ng1'>the Negotiation path</a>. Put the agreement in writing, even one page, and name a contact on both sides. Deliver what you promised before asking for more; reliability is what renews a sponsor next year.",
        practice:
          "Draft a one-page sponsorship or partnership offer for one candidate from cb6: what you ask for, what they get in return, the dates, and a named contact on both sides.",
      },
      {
        id: "cb8",
        kind: "practice",
        title: "Benefits for each group, with proof",
        lesson:
          "A community runs on exchanged benefits: organizers get experience and reputation, members get learning and belonging, sponsors get reach and goodwill, partners get shared outcomes. Prove benefits with evidence, not adjectives: attendance numbers, photos, quotes, member growth, and exactly what the sponsorship paid for. Organizations often formalize this: an OKR pairs an Objective with a few measurable Key Results, and a KPI is a number you watch over time. Pick one number per group that would show the benefit is real. Shared skill: KPIs and OKRs are also practiced in the Career path and in <a href='#projects/bu2'>Projects and business</a>.",
        practice:
          "Write a one-paragraph benefit report of your last event for each group: organizers, members, sponsors and partners. Give each paragraph one number or quote as evidence, and send the sponsor paragraph to your sponsor.",
        tools: [
          { label: "Member-benefits vs sponsor-benefits worksheet", url: "kit/#benefits", note: "community starter kit" },
        ],
      },
      {
        id: "nt14",
        kind: "practice",
        title: "Reach out to new people on purpose",
        lesson:
          "Reaching out to new people works the same way as the earlier stages here: lead with genuine interest, give before you ask, and keep it small. What is different is the first contact: name why you picked them in one sentence, make one specific small ask, and make it easy to say no. Approaching senior people is the same skill with more preparation: they are busy, so show you did your homework and respect their time. Mentors do not have to be senior, but the good ones have experience you can learn from, and the relationship grows through communication over time, not one ask.",
        practice:
          "Pick one imaginary person, either new to you or senior in your field. Write the first message in three sentences: why them, one specific small ask, and an easy out. Do not send anything.",
      },
      {
        id: "nt15",
        kind: "practice",
        title: "Know what fiscal sponsorship is",
        lesson:
          "A community project that wants to receive grants or donations sometimes lacks its own legal entity. Fiscal sponsorship is a fee-based arrangement where an established nonprofit lends its legal and tax status to a project that fits its mission, often with administrative help like payroll and bookkeeping. The trade-offs are real: the sponsor keeps legal control of the project and charges a fee, and both sides can face liability if the arrangement is just a money conduit. The concept comes from the US nonprofit system; Indonesia has its own legal forms and tax rules for community organizations, so the local details need local advice.",
        practice:
          "Take a fictional running club that wants a 50,000,000 rupiah grant. Write two plans: one where the club registers its own entity, one where it works under a fiscal sponsor. List what the club gives up and gains in each, and three questions to ask a sponsor before signing.",
      },
      {
        id: "nt16",
        kind: "practice",
        title: "Talk about AI use with care",
        lesson:
          "Sometimes you suspect a post, application or message was AI-generated, or a community fills up with repetitive AI replies. Handle it with care. Detection is unreliable: research from Stanford found GPT detectors flag non-native English writing as AI-generated far too often, so a style hunch or a detector score is a clue, never evidence, and accusing someone on that basis can harm an innocent person. Better moves: judge the work on quality, ask questions only the author could answer, raise concerns privately and specifically, and set clear community rules about AI use so moderation is about consent and shared expectations, not about catching people.",
        practice:
          "A fictional community group gets ten near-identical generic comments from one account. Write the private, specific message a moderator could send that names the behavior and asks for a change without accusing or attacking the person, plus one community rule that would make the boundary clear for everyone.",
      },
      {
        id: "nt17",
        kind: "practice",
        title: "Notice when a community stops renewing",
        lesson:
          "A community fades quietly: the same longtime members hold every role for years, new and younger people visit once and drift away, and activity slowly shrinks to meetups with no shared project. Guides for neighborhood organizations call out exactly this trap and treat rotation of roles as healthy. Renewal is about the circulation of people, roles and knowledge, not about anyone's age: longtime members carry the community's memory, and the goal is to add new energy alongside them, not push anyone out.",
        practice:
          "For a community you belong to, write down: how many different people held a role in the last two years, how many first-time visitors came back, and what the group does together besides meet.",
      },
      {
        id: "nt18",
        kind: "practice",
        title: "Welcome new people onto a path",
        lesson:
          "The Community Tool Box advises groups to make special efforts to welcome new members and to remove the barriers that keep people from participating. A newcomer stays when three things happen quickly: someone greets them by name, they get a small real task they can finish, and they can see a path from attendee to contributor to organizer.",
        practice:
          "Design the first month for a fictional new member of a community you know: who greets them, which small task they get in week one, and how they would see the next step.",
        tools: [
          { label: "Welcome-and-first-action checklist", url: "kit/#welcome", note: "community starter kit" },
        ],
      },
      {
        id: "nt19",
        kind: "practice",
        title: "Pass on knowledge and responsibility",
        lesson:
          "Longtime members hold knowledge that exists nowhere in writing. Nonprofit succession guides recommend building a deeper bench before you need it, cross-training, and treating handover as a scheduled, repeatable event: the new person shadows the outgoing one for one full cycle of the role, and meeting minutes keep the reasons behind past decisions alive after people move on.",
        practice:
          "Pick one role in a group you know. Write what a shadow would need to see in one full cycle of that role, and name one person who could shadow it next.",
      },
      {
        id: "nt22",
        kind: "practice",
        title: "Keep the community's paperwork alive",
        lesson:
          "Good paperwork is a habit, not a legal project: minutes that record what was decided, and simple money records a treasurer reports regularly, keep a group trustworthy and make handovers possible. In Indonesia, a community can exist informally; Kemenkumham's Ditjen AHU explains that a perkumpulan needs ministerial ratification as a badan hukum to perform civil legal acts as an entity. Whether your group needs that, and what it would change for taxes, bank accounts or contracts, is exactly what to ask a notaris or accountant, because the answer depends on your situation.",
        practice:
          "Write the questions your community would bring to a notaris or accountant: for example whether to register as a badan hukum, what records to keep, and how money should be held and reported.",
      },
      {
        id: "nt21",
        kind: "practice",
        title: "Keep a memory file for people",
        lesson:
          "Staying thoughtful is a system, not a memory feat. Politicians have long kept a Farley file, named after Franklin Roosevelt's campaign manager James Farley, who noted the family details and past conversations of everyone they met so Roosevelt could greet them personally next time; salespeople relied on the Rolodex, the rotating card file that became shorthand for a person's contacts. The modern version is a personal CRM: apps like Mesh (formerly Clay) do it commercially, while Monica is open source and can be self-hosted. A notebook or spreadsheet works too. Two rules matter more than the tool: keep only the notes you actually use, and remember these are real people's details, so store them as privately and respectfully as you would want your own stored.",
        practice:
          "Pick five people you care about. For each, write one line: what is happening in their life right now, and one follow-up you owe. Then act on the oldest follow-up this week.",
      },
      {
        id: "cb9",
        kind: "milestone",
        title: "Milestone: the community runs without you",
        lesson:
          "The real test of a community is whether it survives the founder stepping back. Succession is designed, not hoped for: new organizers need standing, documentation and the experience of leading while you are still around to help. A much-retold heuristic, commonly attributed to German general Kurt von Hammerstein-Equord though its exact origin is unverified, sorts officers by bright or dull, lazy or diligent, and calls the dull-and-diligent combination dangerous. Treat it as folklore, not a rule: sorting people into smart and stupid is not how you choose leaders. The kernel worth keeping is to match responsibility to a person's judgment and energy, and not to mistake busyness for contribution.",
        milestone:
          "Step back from one full cycle: the community plans, runs and wraps an event or project without you organizing it. The new organizer confirms how it went and signs off.",
      },
      {
        id: "n-real",
        kind: "practice",
        title: "Community building has a certificate, and no competition",
        lesson:
          "Community work does have a credential in Indonesia, and it is more specific than it sounds: a BNSP scheme for the designer and facilitator of community development, built on the national work standard, covering community problem analysis, consultation on an intervention programme, and facilitation. It is assessed by a licensed body and it is optional, so nobody needs it to start a community, and it will not make a community work. It is what you show when a funder, a company's social programme or a government office asks what your qualification is. No competition exists for this: no organiser runs a judged contest between communities, and the honest measure is whether the community is still meeting a year after you stopped pushing it.",
        practice:
          "Write the two documents the scheme's units imply, for a community you are in or want to start: a one-page problem analysis naming who is affected and what they already do about it, and a one-page programme design with who does what, when it meets and how it continues without you. Done means both pages exist, the second names at least three other people by role, and you have written one line on what happens if you leave.",
        tools: [
          { label: "SKKNI scheme: Perancang dan Fasilitator Pengembangan Komunitas", url: "https://lsppsi.co.id/wp-content/uploads/2019/05/04-Skema-Perancang-dan-Fasilitator-Komunitas-Ver.-1.0-.pdf", note: "read 29 Dec 2026: the units and the scope of the scheme" },
        ],
      },
    ],
  },
  {
    id: "money", short: "Money", icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18 M16 14h2"/>',
    title: "Money and FIRE",
    tagline: "Budgeting, basic accounting and money habits, Indonesia focus",
    status: "prototype",
    note:
      "General education using made-up example numbers in rupiah. It is not personal financial, tax or investment advice, does not connect to any of your accounts and does not recommend products or providers. Rules and deadlines change; check the official source and a qualified adviser for your situation. The FIRE stages are education about an idea, not a plan for you: outcomes are uncertain, past returns do not guarantee future ones, and no withdrawal rate is safe for everyone. They do not recommend investments or providers; for real decisions, talk to a licensed financial planner, and check any adviser is licensed with OJK. AI chatbots are not financial advisers: expect confident errors and verify everything against official sources.",
    sources: [
      { label: "OJK Sikapi Uangmu: financial literacy for the public (Indonesia)", url: "https://sikapiuangmu.ojk.go.id/FrontEnd/CMS/Article/40786" },
      { label: "LPS FAQ: deposit guarantee (Indonesia)", url: "https://lps.go.id/faq/" },
      { label: "DJP: Panduan SPT Tahunan orang pribadi karyawan (Indonesia tax)", url: "https://pajak.go.id/sites/default/files/2026-09/Panduan%20Lengkap%20-%20SPT%20Tahunan%20Orang%20Pribadi%20Karyawan%20v24082026.pdf" },
      { label: "OpenStax: Basic accounting procedures", url: "https://openstax.org/books/introduction-business/pages/14-3-basic-accounting-procedures" },
      { label: "Financial Planning Association: Updating the Trinity study", url: "https://www.financialplanningassociation.org/article/journal/AUG15-sustainable-retirement-spending-low-interest-rates-updating-trinity-study" },
      { label: "Vanguard: FIRE investing and the 4% rule", url: "https://investor.vanguard.com/investor-resources-education/retirement/early-retirement" },
      { label: "Saxo: FIRE, key considerations and risks", url: "https://www.home.saxo/learn/guides/trading-strategies/financial-independence-retire-early-fire-a-guide" },
      { label: "Investor.gov: Early retirement seminars and scams", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/early" },
      { label: "Investor.gov: Compound interest", url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest" },
    ],
    stages: [
      {
        id: "b1",
        kind: "practice",
        title: "See where money goes",
        lesson:
          "A budget starts with facts. Example: someone earns Rp 8,000,000 a month and spends Rp 7,200,000, but could only name Rp 5,000,000 of it. The missing Rp 2,200,000 is where the budget starts. Tracking is not judging; it is collecting data. Shared skill: freeing savings to start a venture is bootstrapping, in <a href='#projects/bs1'>Projects and business</a>.",
        practice:
          "For one month write down every spend by category on paper or a notes app on your own device. sanggup will not ask for amounts or connect to accounts.",
      },
      {
        id: "b2",
        kind: "practice",
        title: "Make a simple budget",
        lesson:
          "A budget is a plan for next month's money, written before you spend it. Split your income between needs, wants and saving, then give saving first priority. Common rules of thumb give percentage splits, but they come from other countries and incomes; adjust to your real costs.",
        practice:
          "Using last month's tracking, write a budget for next month with three buckets: needs, wants and saving. Check it at mid-month.",
      },
      {
        id: "b3",
        kind: "practice",
        title: "Emergency fund and safe places",
        lesson:
          "An emergency fund covers surprises like a job gap or medical cost without borrowing. It is commonly described in months of essential expenses. OJK publishes guidance on keeping it in suitable instruments. For bank deposits in Indonesia, LPS says it guarantees deposits up to Rp 2 billion per customer per bank, if its conditions are met, so check lps.go.id for the current rules.",
        practice:
          "Add up one month of essential expenses (rent, food, transport, bills). Write how many months of that you have set aside and a target for the next step.",
      },
      {
        id: "b4",
        kind: "practice",
        title: "Accounting basics: your balance sheet",
        lesson:
          "Accounting rests on three elements: assets (what you own), liabilities (what you owe) and equity (what is left, your net worth). Assets equal liabilities plus equity. Double-entry bookkeeping records every transaction in two accounts, so the sides always balance. An income statement shows money in and out over a period; a balance sheet shows what you own and owe at one moment.",
        practice:
          "Write a personal balance sheet with example round numbers: list assets, list debts, subtract. Then write a one-month income statement: income minus spending.",
      },
      {
        id: "b7",
        kind: "practice",
        title: "Bookkeeping practice: record transactions",
        lesson:
          "Bookkeeping is the routine recording of transactions; accounting classifies, summarizes and analyzes them into statements: the balance sheet, income statement and statement of cash flows. To keep the equation balanced every transaction is recorded in two accounts. Example from OpenStax with made-up rupiah: you start a small business with Rp 10,000,000 cash, so assets are 10,000,000 = liabilities 0 + owner's equity 10,000,000. You then borrow Rp 10,000,000 from a bank: assets become 20,000,000 = liabilities 10,000,000 + equity 10,000,000. Both sides rose, so it still balances.",
        practice:
          "Make a simple ledger with columns date, what happened, account 1, account 2, amount. Record five made-up transactions, such as a sale, buying supplies and a loan payment, and check after each that assets equal liabilities plus equity.",
      },
      {
        id: "b5",
        kind: "practice",
        title: "Debt basics",
        lesson:
          "List every debt with its balance, interest rate and minimum payment. Two common approaches to paying down several debts: pay extra on the highest interest rate first (avalanche), or the smallest balance first (snowball). The first saves more interest; the second can feel motivating. Never skip minimum payments. Be wary of lenders who are not licensed; check OJK.",
        practice:
          "Make a list of any debts and compare avalanche with snowball on paper using made-up numbers first.",
      },
      {
        id: "b6",
        kind: "practice",
        title: "Tax paperwork basics (Indonesia)",
        lesson:
          "In Indonesia, individual taxpayers file an annual tax return, the SPT Tahunan, with the tax office (DJP). The DJP employee guide gives 31 March as the filing and payment deadline, with an option to extend by up to two months if conditions are met. Deadlines and rules can be adjusted by government, so check pajak.go.id each year. For your case, ask DJP or a qualified tax consultant.",
        practice:
          "Open the DJP guide for your income type and list the documents you would need, such as your employer's withholding slip.",
      },
      {
        id: "b8",
        kind: "practice",
        title: "Learn what investing is",
        lesson:
          "Investing means putting money into something, like stocks or bonds, hoping it grows, with the risk that it can also shrink. Two ideas carry most of the weight. Compound interest is interest paid on the principal and on the interest already earned, so growth accelerates over years; starting early matters more than starting big. Diversification means spreading money across different investments so one failure cannot sink the whole amount. Risk and return move together: anything promising high returns with no risk is a red flag, and in Indonesia you can check whether a financial product or adviser is licensed with OJK before trusting it.",
        practice:
          "Take a fictional 10,000,000 rupiah. On paper, split it across three imaginary investments with different risk levels and write why you chose the split. Then compute what 10,000,000 becomes in 20 years at a steady fictional 6 percent a year, compounded yearly, and note how much of the final number is interest on interest.",
      },
      {
        id: "r1",
        kind: "practice",
        title: "What FIRE means",
        lesson:
          "FIRE stands for Financial Independence, Retire Early. It combines a high savings rate, controlled spending and long-term investing, aiming to leave full-time work earlier than usual. How it turns out depends on income, markets and personal circumstances. Financial independence can also simply mean having choices.",
        practice:
          "Using example numbers, calculate a savings rate: money saved divided by income. Write what 'financial independence' would mean in your own words.",
      },
      {
        id: "r2",
        kind: "practice",
        title: "The 4% rule and its limits",
        lesson:
          "A popular rule of thumb says you need about 25 times your yearly spending. It comes from US studies of historical returns. The Trinity study found that a 4% first-year withdrawal, adjusted for inflation, survived 95% of the historical 30-year periods tested for a stock and bond mix. That is not a promise. It used US data, a 30-year horizon and past returns. Early retirees need longer horizons, bad early years can hurt most (sequence risk), and Indonesia's inflation, markets, taxes and health costs differ from the US.",
        practice:
          "With example numbers, multiply a yearly spending by 25. Then redo it assuming higher spending and lower returns and see how far the target moves.",
      },
      {
        id: "r3",
        kind: "practice",
        title: "Trade-offs and warning signs",
        lesson:
          "Vanguard notes FIRE takes discipline and sacrifice during working years, and early retirees face a long period with healthcare, inflation and market risk. Plans need flexibility, such as part-time income or cutting spending in bad years. Investor.gov warns about early-retirement seminars used to sell products or scams. Be skeptical of promised returns or pressure to act.",
        practice:
          "Write three risks to an early-retirement plan and one way you could adapt to each. Add one rule for yourself, like never sending money to anyone who guarantees returns.",
      },
      {
        id: "b9",
        kind: "practice",
        title: "The price per month, not the sticker",
        lesson:
          "A price is not a cost until you divide it by what you get and by how long you keep it. A big upfront discount, a bundle that includes data you never use, a yearly bill that looks small: the comparable number is the cost per month, or per use, over the period you would actually keep it. Do the division, add the one-off fees, then decide, and write down the assumption about how long you will keep it, because that assumption is doing most of the work.",
        practice:
          "Take two real offers you are choosing between, such as two phone plans or two subscriptions. Write the cost per month over the period you would actually keep each one, including any one-off fee, then pick one and write the assumption that would flip your choice.",
      },
      {
        id: "m-real",
        kind: "practice",
        title: "The licence is for selling securities, and the contest is virtual trading",
        lesson:
          "Money has one real licence and it is narrow: an individual who works at a securities company and deals in securities must hold an OJK individual licence as a broker-dealer representative, a WPPE, and the licence needs a competency certificate from a capital market assessment body first. That is required by law for that job, and it is not a licence to invest, advise friends or manage your own money, all of which need nothing. The competition is the Virtual Trading Competition, run for the 49th anniversary of the capital market by the exchange, the clearing house and the central custodian with OJK's support, using virtual trades on IDX Mobile; it is built for university students, so check eligibility before planning around it.",
        practice:
          "Do the two things that make this real. First, sit one mock WPPE paper: find a question set from a capital market training provider, do 40 questions closed book, and score it, then list the three topics you failed. Second, open a virtual trading account or register for the next competition and write the rules it imposes on position size. Done means the score, the three topics and the competition's position rule are written down. Neither step means you may manage anyone else's money.",
        tools: [
          { label: "OJK: individual licences at a securities company, WPE and WPPE", url: "https://sikapiuangmu.ojk.go.id/FrontEnd/CMS/Article/35", note: "read 29 Dec 2026: the requirement to hold an individual licence" },
          { label: "Virtual Trading Competition 2026, BEI, KPEI and KSEI with OJK", url: "https://rdis.idx.co.id/id/events/virtual-trading-competition-vtc-2026", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "write", short: "Writing", icon: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 21V5 M8 7h7"/>',
    title: "Writing and journalism",
    tagline: "From idea to finished first draft",
    status: "prototype",
    note:
      "Original exercises for your own writing. sanggup does not write your book for you. Word counts below are examples, not rules; choose a pace you can keep. The journalism stages are general education drawn from published ethics codes and reporting guidance; sanggup does not verify facts, contact sources or review your stories, and publishing carries real legal and ethical duties that vary by country, including defamation and privacy law.",
    sources: [
      { label: "Author Revolution: How to write a first draft in six weeks", url: "https://www.authorrevolution.org/blog/how-to-write-a-first-draft-in-six-weeks" },
      { label: "Writer by Nature: How to write a book, steps and outline", url: "https://writerbynature.com/how-to-write-a-book/" },
      { label: "Literary Hub: David Yoon on creative endurance", url: "https://lithub.com/david-yoon-on-how-to-cultivate-creative-endurance/" },
      { label: "Writers Club of America: Steps for drafting your first version", url: "https://writersclubofamerica.com/2025/08/11/steps-for-drafting-your-first-version/" },
      { label: "Society of Professional Journalists: Code of Ethics", url: "https://www.spj.org/spj-code-of-ethics/" },
      { label: "Reuters: Journalistic Standards handbook", url: "https://handbook.reuters.com/" },
      { label: "UNESCO: Journalism, Fake News and Disinformation handbook", url: "https://www.unesco.org/en/articles/journalism-fake-news-disinformation" },      { label: "Chatham House: the Chatham House Rule", url: "https://www.chathamhouse.org/about-us/chatham-house-rule" },
      { label: "University of Wisconsin Writing Center: Using interview data", url: "https://writing.wisc.edu/handbook/academicwriting/interviewdata/" },

    ],
    stages: [
      {
        id: "w1",
        kind: "practice",
        title: "Define your book",
        lesson:
          "Before writing, decide who the book is for and what it promises them. For nonfiction that is the problem it solves; for fiction, the story question. Write it in one sentence.",
        practice:
          "Write your reader, and a one-sentence description of the book. Say it aloud to someone.",
      },
      {
        id: "w2",
        kind: "practice",
        title: "Outline loosely",
        lesson:
          "An outline is a roadmap, not a cage. Writers advise outlining chapters or main events, but keeping it loose so new ideas fit. David Yoon wrote a very detailed beat sheet and found he still had to adapt while drafting.",
        practice:
          "List 10 to 20 chapter or scene titles with one line each. Mark the three you most want to write.",
      },
      {
        id: "w3",
        kind: "practice",
        title: "Set a pace you can keep",
        lesson:
          "A book is many small sessions. As an example, a 60,000-word draft in six weeks is about 10,000 words a week, which is roughly 2,000 a day over five days. That is a sprint, not a norm. Many people write far less per day over a longer time. Rest days belong in the plan.",
        practice:
          "Choose a daily or weekly word target, and a fixed time. Write for three sessions and note how much you actually wrote.",
      },
      {
        id: "w4",
        kind: "practice",
        title: "Finish a rough first draft",
        lesson:
          "A first draft's job is to exist. Use your outline as a guide and write the parts that excite you first if you get stuck. Do not edit while drafting; you can only improve pages that exist.",
        practice:
          "Write one full chapter or section without going back to edit. Mark places to fix with a symbol and keep going.",
      },
      {
        id: "w5",
        kind: "practice",
        title: "Revise and ask for feedback",
        lesson:
          "Revision comes after a full draft. Read it aloud, cut what does not serve the reader, then ask a trusted reader specific questions, such as where they got bored or confused.",
        practice:
          "Pick one chapter, revise it once, and give it to one trusted reader with two specific questions.",
      },
      {
        id: "jr1",
        kind: "practice",
        title: "Truth and verification first",
        lesson:
          "The SPJ code opens with seeking truth and reporting it: accuracy over speed, verification over assumption. UNESCO's handbook treats disinformation as the core challenge of the craft. Journalism begins when you check something others only repeat.",
        practice:
          "Take one claim circulating in your feeds today. Trace it to its original source. Write down whether the original actually says what the claim says.",
      },
      {
        id: "jr2",
        kind: "practice",
        title: "Independence and minimizing harm",
        lesson:
          "Journalists act independently: first loyalty to the public, conflicts of interest disclosed. They also minimize harm: reporting affects real people, so the public's need to know is weighed against the impact on sources and subjects, especially private and vulnerable people.",
        practice:
          "Write your own conflicts list: employers, communities, sponsors, friendships that could bias what you cover. Then take one story idea and note who could be harmed by it and one choice that reduces the harm without hiding the truth.",
      },
      {
        id: "jr3",
        kind: "practice",
        title: "Gather from people and documents",
        lesson:
          "Reporting starts from a question, not a conclusion, and works from primary material: interviews, documents, data, your own observation. Reuters' standards stress accurate quotes and sourcing. One source is a claim; two independent sources start to be a fact.",
        practice:
          "Pick a real question near you. List two people you could interview and two documents or data sources you could read. Do one interview or read one primary document, take dated notes, and verify three facts against independent sources.",
      },
      {
        id: "jr4",
        kind: "practice",
        title: "Structure the report and stand behind it",
        lesson:
          "A report is structured for the reader: most important facts first, attribution for every claim, context for why it matters. Accountability separates journalism from content: show your evidence where you can and correct errors quickly and visibly.",
        practice:
          "Write your own corrections policy in three sentences: how people can report an error to you, what you will do, and how fast.",
      },
      {
        id: "w6",
        kind: "practice",
        title: "Use AI as a drafter, not the author",
        lesson:
          "A chatbot can produce a draft in seconds, but the draft is a starting point, not a finished piece. It can state wrong facts confidently, and its default voice is generic. Check every factual claim against a source you trust, and rewrite until the piece sounds like you. What you publish has your name on it, so you own every sentence.",
        practice:
          "A fictional AI draft says: 'The Bandung Book Fair drew 80,000 visitors in 2024 and is the oldest book fair in Asia.' List the claims you would need to check and where you would check them. Then rewrite the sentence as your own opening, keeping only what you could verify.",
      },
      {
        id: "w7",
        kind: "practice",
        title: "Get a piece reviewed, then revise",
        lesson:
          "Writing improves through review: share a specific piece, ask a reader what confused them and what they remember, then revise and share again. A chatbot can also critique a draft and is always available, but it reads differently from your real audience, so use its notes as a complement, not a verdict. The milestone sign-off in this path still comes from a person.",
        practice:
          "Pick a short piece you wrote, real or fictional. Ask one person to read it and answer two questions: where did you stop understanding, and what do you remember? Optionally compare with a chatbot's critique. Revise one section based on the feedback.",
      },
      {
        id: "w8",
        kind: "practice",
        title: "Know the Chatham House Rule",
        lesson:
          "Some meetings run under the Chatham House Rule: participants are free to use the information received, but neither the identity nor the affiliation of the speakers may be revealed. It exists so people can speak openly. If you write about or share what was discussed, you can use the substance but never name or hint at who said it. When you organize a discussion, say up front which rule applies; when you attend one, ask if it is unclear. Shared skill: the same respect for a room applies in the <a href='#network/cb2'>Network and community</a> path.",
        practice:
          "A fictional meetup under the Chatham House Rule discussed salaries, and one speaker admitted their company missed payroll twice. Write two shareable sentences about the discussion that use the information without identifying anyone, then one sentence that would break the rule, marked as the violation.",
      },
      {
        id: "w9",
        kind: "practice",
        title: "Interview people for a book",
        lesson:
          "For nonfiction, interviews bring firsthand stories and perspectives that desk research cannot. Prepare open questions about real experiences, including what went wrong, not only general advice. Agree up front on recording, attribution and what may be published; an interview is not automatically off the record or under any rule you did not agree on. Talk to people with different experiences of the topic, so the book tests its assumptions instead of only illustrating them, and fact-check claims from interviews like any other source. Shared skill: the consent habit is the same one as in the survey stages of <a href='#surveying/sv1'>the Surveying people path</a>.",
        practice:
          "Plan a fictional interview for a book chapter: five open questions about one person's real experience of the topic, including one about a failure. Then write the consent sentence you would actually say before pressing record, covering recording, attribution and what may be published.",
      },
      {
        id: "jr5",
        kind: "milestone",
        title: "Milestone: file one report",
        lesson:
          "A finished piece carries verified facts, named sources and a structure a reader can follow. Short and accurate beats long and impressive.",
        milestone:
          "Write and share one short report, 300 to 500 words, answering a real question, with sources named. An editor, mentor or informed reader checks the facts and signs off.",
      },
      {
        id: "w-real",
        kind: "practice",
        title: "The press card test, and a journalism prize to enter",
        lesson:
          "Writing has no licence, and journalism has a competency test that the industry treats as its standard: the Uji Kompetensi Wartawan, run by the Press Council with licensed testing bodies, in three levels from Muda to Utama. The requirements are working conditions, not a course: an active press card, at least a year as a journalist, a letter from your editor, and published work from the last three months, which means you cannot sit it before you are already doing the job. It is not required by law to write, and it does not cover books or fiction. The competition is open to anyone with a published piece: the Ministry of Human Rights ran a journalism competition in 2026 on the theme of rights for all, in text, video and photo, with a 5 December deadline and prizes from five to ten million rupiah.",
        practice:
          "Enter one competition with a piece you have already published, or write the pitch for one. Take the 2026 human rights competition's three categories and choose one, then either submit a published work that fits or write a 200-word pitch, the outlet you would place it in, and the two people you would interview. Done means the submission is in, or the pitch exists with the outlet and the two names, plus one line on which UKW level your current work would already qualify for.",
        tools: [
          { label: "Dewan Pers: the requirements for the journalist competency test", url: "https://dewanpers.or.id/read/page/11-11-2023-langkah-sertifikasi", note: "read 29 Dec 2026" },
          { label: "Kompetisi Karya Jurnalistik HAM 2026, Kementerian HAM", url: "https://hamdans.kemenham.go.id/kegiatan/kompetisi-karya-jurnalistik-ham-2026-persembahan-kementerian-ham-ri-dalam-rangka-hari-ham-sedunia-ke-78", note: "read 29 Dec 2026: three categories, 5 December deadline" },
        ],
      },
    ],
  },
  {
    id: "swimming", short: "Swimming", icon: '<circle cx="16" cy="6" r="2"/><path d="M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0 M6 12l5-3 4 3"/>',
    title: "Swimming",
    tagline: "Water safety first, then lessons with a qualified instructor",
    status: "prototype",
    note:
      "No app can teach you to swim. Swimming must be learned in the water with a qualified instructor, and children always need close, constant adult supervision. These stages cover water safety and how to find and prepare for proper lessons. Finishing them is self-logged and shows nothing about your swimming ability or safety in water.",
    sources: [
      { label: "WHO: Drowning fact sheet", url: "https://www.who.int/en/news-room/fact-sheets/detail/drowning" },
      { label: "CDC: Preventing drowning", url: "https://www.cdc.gov/Drowning/Prevention/" },
      { label: "Red Cross: Summer safety, drowning and reach or throw", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/summer-safety.html" },
    ],
    stages: [
      {
        id: "w_1",
        kind: "practice",
        title: "Why water safety comes first",
        lesson:
          "The CDC says drowning happens in seconds and is often silent, and can happen to anyone with access to water. WHO notes young children are at particular risk and that risk rises when they are in water without adult supervision. Basic swimming and water safety skills are one of several protections, not a guarantee.",
        practice:
          "Write down the water places you or your family use: pool, beach, river, bathtub, well. Mark which have fences, covers or a lifeguard.",
      },
      {
        id: "w_2",
        kind: "practice",
        title: "Supervise and stay safe",
        lesson:
          "CDC advice: designate a responsible adult to watch children closely and constantly near water, without phone, reading or alcohol as distractions, and keep supervising even after a child has had swim lessons or when a lifeguard is present. Fence pools on all four sides and lock access doors. Wear a life jacket on boats. WHO also notes swimming alone and drinking alcohol before swimming raise risk.",
        practice:
          "Write three personal water rules, such as never swim alone, no alcohol before swimming, life jacket on boats, and share them with the people you swim with.",
      },
      {
        id: "w_3",
        kind: "practice",
        title: "Find proper lessons",
        lesson:
          "Formal swimming lessons can reduce drowning risk, according to the CDC. WHO says programs should have safety-tested teaching, a safe training area, and safe student-instructor ratios. Look for an instructor or club with recognized qualifications.",
        practice:
          "Contact a local pool or swim school and ask: Who are your instructors and what qualifications do they hold? What is the student-instructor ratio? Is there a lifeguard on duty? What level am I placed in? Book a first lesson.",
      },
      {
        id: "w_4",
        kind: "practice",
        title: "If someone is in trouble",
        lesson:
          "The Red Cross rule for bystanders is: reach or throw, don't go. Drowning is fast and often silent. Call for help, reach with an object or throw something that floats, and stay on dry ground. Rescue and resuscitation techniques must be learned in training.",
        practice:
          "At your usual water place, find where a rescue ring, pole or floating object is, and where the emergency numbers are posted. If there is none, note that.",
      },
      {
        id: "w_5",
        kind: "milestone",
        title: "Milestone: take a real beginner lesson",
        lesson:
          "The CDC says formal swimming lessons can reduce drowning risk, while stressing they are one of several layers of protection, not a guarantee. A qualified instructor can correct your breathing, floating and kicking in the water in a way no text can.",
        milestone:
          "Book and complete a beginner swimming session with a qualified instructor at a supervised pool. The instructor confirms you attended and practiced, and signs off. This records attendance, not swimming ability or safety in water.",
      },
      {
        id: "sw-real",
        kind: "practice",
        title: "No licence to swim, a coaching licence to teach it, and a national championship",
        lesson:
          "Nobody needs a credential to swim, and none exists for swimming well. What exists is a coaching licence: the national federation, PRSI, now Akuatik Indonesia, runs coach courses at levels C, B and A, and a course ends with a certificate, which is what a club asks for before you teach. That is a certificate to coach, not to swim, and it is optional. The competition is the national championship: the Kejuaraan Nasional Akuatik 2026 ran from 28 April to 1 May and its results are published by the federation, which is also the selection route towards the SEA Age Group meet and the Asian Games. Entry is through a club and a provincial federation, so the practical step is joining one.",
        practice:
          "Write your two numbers first: the longest continuous swim you have done, with the stroke and the pool length, and your time for 100 metres. Then find the club nearest you that is affiliated to the provincial federation and write its training schedule and what it asks of a new member. Done means both numbers are written with the date they were swum, and the club's schedule and entry requirement are written down.",
        tools: [
          { label: "Akuatik Indonesia: national championship results, 28 April to 1 May 2026", url: "https://akuatikindonesia.id/hasil-kejuaraan", note: "read 29 Dec 2026" },
          { label: "PRSI coach licensing: a national C and B course, reported", url: "https://kuasakata.com/read/berita/72450-peserta-pelatihan-pelatih-renang-lisensi-c-dan-b-nasional-di-brebes-apresiasi-kerja-panitia", note: "read 29 Dec 2026: participants received coaching certification" },
        ],
      },
    ],
  },
  {
    id: "driving", short: "Driving", icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3 12h7 M14 12h7 M12 14v7"/>',
    title: "Driving",
    tagline: "Rules and licence steps in the app, driving with a real instructor",
    status: "prototype",
    note:
      "Reading cannot make you able to drive or ride. Safe driving needs supervised practice with a qualified instructor and passing the official tests. Rules and fees change; the Korlantas page is the source of truth. Finishing a stage here is self-logged and proves nothing about your driving ability.",
    sources: [
      { label: "Korlantas Polri: Panduan SIM (Indonesia)", url: "https://korlantas.polri.go.id/panduan-sim/" },
    ],
    stages: [
      {
        id: "v_1",
        kind: "practice",
        title: "The licence path in Indonesia",
        lesson:
          "According to Korlantas Polri's SIM guide, the minimum age is 17 for SIM A (private car) and SIM C (motorbike under 250cc), 18 for SIM CI and 19 for SIM CII. A new SIM requires your KTP, a physical health certificate, a psychological test, and, under the guide's current rules, active BPJS Kesehatan membership. For a new SIM you go to a Satpas in person for photo and fingerprints and the exams; the guide describes online steps for renewal. The guide lists the official fee as Rp 120,000 for SIM A and Rp 100,000 for SIM C, excluding health and psychology tests. Check the guide for current rules.",
        practice:
          "Open the Korlantas guide and write down which SIM you need, the documents you must prepare and the nearest Satpas.",
      },
      {
        id: "v_2",
        kind: "practice",
        title: "Theory and signs",
        lesson:
          "The theory exam is computer-based and covers road safety and traffic signs. Korlantas points to the e-book on traffic rules in its app and to online simulations. Learn what each sign means, and the rules on priority, speed and parking where you drive.",
        practice:
          "Study a set of traffic signs and take a practice simulation. Write down the three you got wrong and what they mean.",
      },
      {
        id: "v_3",
        kind: "practice",
        title: "Learn with a qualified instructor",
        lesson:
          "Vehicle control, observation and hazard judgment are learned by driving with an experienced instructor in a safe place, and never alone while you are still learning. Korlantas says the practical exam includes braking and balance, U-turn, S-track and emergency braking tests, and offers a coaching clinic at Satpas to try the S-track.",
        practice:
          "Find a licensed driving instructor or school, or a Satpas coaching clinic, and book a first supervised session.",
      },
      {
        id: "v_4",
        kind: "practice",
        title: "Safe habits",
        lesson:
          "Plan every trip so you are rested, sober and unhurried, with your phone out of use. Wear a helmet on a motorbike and a seatbelt in a car. These are basic habits that instructors teach and reinforce.",
        practice:
          "Write your personal driving rules and check that you follow them on your next five trips as a passenger or driver.",
      },
      {
        id: "v_6",
        kind: "practice",
        title: "Rehearse the evacuation drive",
        lesson:
          "A route you have only looked at is not a route you know. Evacuation guidance is to leave early, take one known route and have a second, and keep enough fuel that you are not queuing at a pump when everyone else is. The rehearsal is the point: drive the way once in ordinary conditions and notice the two junctions you would miss in the dark, where you would turn if the road was blocked, and how long it actually takes. A plan that has never been driven is a guess with a map.",
        practice:
          "Drive your household's agreed evacuation route once, with the meeting point and the alternative road written down before you start. If no route is agreed yet, agree one first or use the way you would actually leave. Note the two junctions you would miss at night, where you would turn if the road was blocked, and the real travel time.",
      },
      {
        id: "v_5",
        kind: "milestone",
        title: "Milestone: supervised practice",
        lesson:
          "Korlantas describes practical exam elements such as braking and balance, the U-turn, the S-track and emergency braking, and offers a coaching clinic at Satpas. Supervised practice with a licensed instructor is how vehicle control is actually built.",
        milestone:
          "Complete a supervised driving practice session with a licensed instructor or driving school. The instructor confirms what you practiced and signs off. This records practice, not driving competence or licence readiness.",
      },
      {
        id: "dr-real",
        kind: "practice",
        title: "End at the SIM: the classes, the tests, the fee",
        lesson:
          "Driving ends at the SIM, and the SIM is required by law to drive on a public road. The classes are set by police regulation: A for a private four-wheeler up to 3,500 kg and A umum for public passenger and goods vehicles of the same weight; B1 for private vehicles over 3,500 kg, B1 umum for public buses and trucks; B2 for heavy equipment, prime movers and trailers over 1,000 kg, with a B2 umum version; C for a motorcycle up to 250 cc, C1 for 250 to 500 cc and C2 above 500 cc; D and D1 for drivers with disabilities, equivalent to C and A. The minimum ages are 17 for A and C, 18 for C1 and 19 for C2. The health requirement is two documents: a physical certificate from a doctor appointed by the police or through the e-Rikkes app, and a psychological certificate through e-Ppsi, plus an active national health insurance membership. The tests are a computerised theory test on road rules and safe driving, then a practical test with braking and balance, a U-turn, a figure S and an emergency stop. The fee is set by regulation, PNBP under PP 76/2020: Rp120,000 for A, Rp100,000 for C, C1 or C2, Rp50,000 for D or D1, with the health and psychological tests billed separately at roughly Rp75,000 to Rp100,000 together.",
        practice:
          "Write the class you actually need and the one you would want next, with what each lets you drive in your own words, then the five documents and both tests in order, with the fee for your class and the date you will book. Done means the page names the class, what it covers, every requirement, the fee, and a booking date. Then find one IMI-sanctioned event in the discipline closest to your car and write whether you would need a competition licence for it.",
        tools: [
          { label: "Korlantas: requirements, costs and the test sequence for a new SIM", url: "https://korlantas.polri.go.id/panduan-sim/", note: "read 29 Dec 2026: e-Rikkes, e-Ppsi, JKN, AVIS theory test, practical test, PNBP fees" },
          { label: "The SIM classes and what each one covers, under Perpol 2/2023", url: "https://otomotif.antaranews.com/berita/4438841/jenis-sim-di-indonesia-berdasarkan-golongan-kendaraan", note: "read 29 Dec 2026: A, A umum, B1, B1 umum, B2, B2 umum, C, C1, C2, D, D1" },
          { label: "IMI: the 2026 motorsport regulations, rally, slalom, karting and the rest", url: "https://imi.id/regulasi-olahraga-mobil/", note: "read 29 Dec 2026: the competition route, which needs a licence, unlike road driving" },
        ],
      },
    ],
  },
  {
    id: "language", short: "Languages", icon: '<path d="M4 5h16v11H9l-5 4z"/>',
    title: "Languages",
    tagline: "Speak early, practice daily, check your level",
    status: "prototype",
    note:
      "General method for learning any language. It does not teach a particular language and a milestone here is a conversation review by a person, not an official exam or certificate.",
    sources: [
      { label: "Council of Europe: CEFR levels", url: "https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions" },
      { label: "Kim 2022: Effects of spaced practice on second language learning (meta-analysis)", url: "https://onlinelibrary.wiley.com/doi/10.1111/lang.12479" },
      { label: "Nature Reviews Psychology: Spacing and retrieval practice", url: "https://www.nature.com/articles/s44159-022-00089-1" },
    ],
    stages: [
      {
        id: "l_1",
        kind: "practice",
        title: "Set a goal and know the levels",
        lesson:
          "The Council of Europe's CEFR describes six levels, A1 to C2, grouped as Basic User, Independent User and Proficient User. It is a common way to describe what you can do in a language. Pick a goal in those terms, such as holding a simple conversation, not just 'become fluent'.",
        practice:
          "Pick a language and write a goal for three months, like introducing yourself and ordering food. Say which CEFR level that is closest to.",
      },
      {
        id: "l_2",
        kind: "practice",
        title: "Learn with spacing and recall",
        lesson:
          "Research reviews of learning find that spacing study over time and practicing retrieving words from memory work better than cramming or only re-reading. A 2022 meta-analysis of second-language studies found benefits from spaced practice.",
        practice:
          "Pick ten useful words or phrases. Test yourself without looking today, tomorrow, in three days and in a week, and note which you forget.",
      },
      {
        id: "l_3",
        kind: "practice",
        title: "Speak from the start",
        lesson:
          "Speaking is a skill you only build by speaking. Start with a few sentences you will actually use and say them aloud, even if they are wrong. Listening daily, even a few minutes, trains your ear.",
        practice:
          "Say five sentences about yourself aloud in your target language, record or write them, and listen back for mistakes. Listen to ten minutes of real speech today.",
      },
      {
        id: "l_4",
        kind: "practice",
        title: "Find a conversation partner",
        lesson:
          "Conversation with a teacher, tutor or friend gives feedback an app cannot. Be honest that you are a beginner and ask them to correct you gently.",
        practice:
          "Arrange a short conversation with a person who speaks the language. Prepare three questions to ask them.",
      },
      {
        id: "l_6",
        kind: "practice",
        title: "Rehearse with AI, then talk to people",
        lesson:
          "A chatbot is a patient rehearsal partner: it never gets tired of your third attempt at a dialogue. Use it to practice phrasing, then check its translations against a dictionary or a trusted source, because fluent-sounding output can still be subtly wrong. The goal is still conversation with real people; AI rehearsal prepares you for it, it does not replace it.",
        practice:
          "Write a six-line dialogue in a language you are learning, real or imagined, for ordering at a small warung. Rehearse it aloud three times. Then pick two sentences and check their wording against a dictionary or trusted learning source, noting anything you would say differently.",
      },
      {
        id: "l_5",
        kind: "milestone",
        title: "Milestone: a five-minute conversation",
        lesson:
          "A real conversation shows you more than a quiz. It is a check of your own progress, not an official level.",
        milestone:
          "Have a five-minute conversation in your target language on a topic you chose. A fluent speaker or teacher who listened signs off.",
      },
      {
        id: "l-real",
        kind: "practice",
        title: "Take the Indonesian proficiency test, then debate",
        lesson:
          "There is no licence for speaking a language, and Indonesia does have a national test of its own: the UKBI, run by the language agency at the education ministry, an adaptive test of Indonesian reading, listening, writing and speaking that returns a score and a rank. It is optional but recognised, and some civil service, university and journalism routes ask for it. For a foreign language the recognised tests are the international ones, and they are not Indonesian credentials. The competition is university debating: the National University Debating Championship, run by the ministry's talent body, is the national English-language debate championship, entered through your university, and it is the clearest competitive test of using a language under pressure.",
        practice:
          "Sit one UKBI section, or one full practice paper if a sitting is not available, and record the score and rank. Then do one debate round at whatever level you can reach: a university selection, a club round, or a recorded round judged against the championship's format, with a motion you have not prepared. Done means the score is written with its date, and one round is done with the motion, your side and one thing you would say differently.",
        tools: [
          { label: "Badan Bahasa: the participant guide to the UKBI adaptive test", url: "https://badanbahasa.kemendikdasmen.go.id/post/download_doc/273", note: "read 29 Dec 2026: sections, scoring and how the ranks work" },
          { label: "BPTI: the talent events it runs, including the NUDC", url: "https://bpti.kemdikbud.go.id/ajang-talenta/", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "music", short: "Music", icon: '<path d="M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3 M20 16a3 3 0 1 1-3-3"/>',
    title: "Music",
    tagline: "Play something real, a little every day",
    status: "prototype",
    note:
      "Instrument-neutral practice habits from music educators. It does not teach a specific instrument; a teacher is the best way to learn technique. Sign-off is a friend's or teacher's listen in this same-device demo, not an exam.",
    sources: [
      { label: "Berklee: Practice tips and techniques", url: "https://pulse.berklee.edu/content/practicepalooza/journal/PracticeTips.pdf" },
      { label: "UT Austin Center for Music Learning: 10 tips for effective practice", url: "https://cml.music.utexas.edu/online-resources/intelligent-music-practice/10-tips-for-effective-practice" },
      { label: "Yamaha: Practice effectively, go slow to go fast", url: "https://hub.yamaha.com/music-educators/prof-dev/teaching-tips/practice-effectively/" },
    ],
    stages: [
      {
        id: "u_1",
        kind: "practice",
        title: "Choose an instrument and a piece",
        lesson:
          "Pick one instrument, including your voice, and one short piece you love and can reach. Berklee's practice tips stress setting realistic short and long goals, so choose something small enough to finish.",
        practice:
          "Pick the instrument and a piece of 8 to 16 bars. Find a recording and a score, tab or teacher for it.",
        tools: [
          { label: "nada", url: "https://vanipy.com/nada/", note: "web: turns a small JSON recipe into a .mid you can practice along with" },
          { label: "denting", url: "https://vanipy.com/denting/", note: "web, draft: direct a piece with everyday words, export a real .mid" },
          { label: "tengok", url: "https://vanipy.com/tengok/", note: "web version: opens .mid and other files in the browser; files stay on this device" },
        ],
      },
      {
        id: "u_2",
        kind: "practice",
        title: "Short sessions, every day",
        lesson:
          "Berklee advises practicing every day, because short daily sessions beat long ones once or twice a week. Start with 10 to 15 minutes at the same time each day.",
        practice:
          "Practice 10 to 15 minutes a day for five days and mark each day.",
      },
      {
        id: "u_3",
        kind: "practice",
        title: "Slow down",
        lesson:
          "Yamaha's educator advice is that you can play almost anything if you take it slow enough, often at half tempo or slower, so you understand the rhythms and pitches before speeding up.",
        practice:
          "Play your hardest four bars at half speed until they are clean three times in a row, then speed up a little.",
      },
      {
        id: "u_4",
        kind: "practice",
        title: "Make one small thing great",
        lesson:
          "UT's Center for Music Learning suggests that rather than improving many things at once, you pick one small thing and make it great, like how a single note starts.",
        practice:
          "Pick one small detail in your piece, and spend one session only on it. Record before and after and compare.",
      },
      {
        id: "u_6",
        kind: "practice",
        title: "Play for someone, then play it again",
        lesson:
          "Music grows through being heard: play a specific piece for one person, ask what came across and what to fix first, practice that, and play it again. A recording of yourself is the next best reviewer when nobody is around. Listening apps and AI tools can comment on a recording's notes and timing, but they cannot judge how the music feels in the room; a person's ear still closes the loop.",
        practice:
          "Play one short piece for a person or record yourself playing it. Note two specific comments from the listener or the recording, pick one thing to fix, and play the piece again with that fix in mind.",
      },
      {
        id: "u_5",
        kind: "milestone",
        title: "Milestone: play it for someone",
        lesson:
          "Playing for another person is a different skill from practicing alone. It is okay to make mistakes; keep going.",
        milestone:
          "Play your piece from start to finish for a friend or teacher, who signs off.",
      },
      {
        id: "mu-real",
        kind: "practice",
        title: "The musician's certificate, and a song competition to enter",
        lesson:
          "Music has a real assessment route in Indonesia: a BNSP-licensed body for music certifies twenty schemes, among them singer at three levels, instrumentalist, songwriter, arranger, composer, conductor, music teacher and artist manager, each against a national work standard. It is optional, and nothing in law requires a musician to hold it; it is what a school, a studio or a formal engagement may ask for, and it is the closest thing this field has to a qualification. The competition is a song contest, and there are several a year: the 2026 children's song competition run through the culture ministry's programme was open to all ages, required a score and lyrics with a song of at most three minutes, and took entries through its own site.",
        practice:
          "Choose one and finish it. For the certificate: pick the scheme that matches what you already do, download its unit list, and mark the units you could evidence today and the ones you could not. For the competition: write one song to a stated theme, with lyrics and a lead sheet, and record a demo of at most three minutes. Done means either the marked unit list exists or the song and its demo exist, and in both cases one line says what you would have to fix before an assessor or a jury heard it.",
        tools: [
          { label: "BNSP: LSP Musik Indonesia, twenty schemes", url: "https://bnsp.go.id/lsp/musik-indonesia", note: "read 29 Dec 2026: the scheme list, from Penyanyi Pratama to Komponis" },
          { label: "KILA 2026: the song competition rules", url: "https://kilaindonesia.id/wp-content/uploads/2026/06/Ketentuan-Lomba-Cipta-Lagu-KILA-2026.pdf", note: "read 29 Dec 2026: all ages, score and lyrics, three minutes" },
        ],
      },
    ],
  },
  {
    id: "math", short: "Math", icon: '<path d="M5 7h6 M8 4v6 M14 7h6 M5 17h6 M14 14l6 6 M20 14l-6 6"/>',
    title: "Math",
    tagline: "Problems you can check yourself",
    status: "prototype",
    note:
      "A problem-solving method with small worked examples you can verify yourself. It is not a school curriculum.",
    sources: [
      { label: "Pólya's four phases, How to Solve It (overview)", url: "https://en.wikipedia.org/wiki/How_to_Solve_It" },
      { label: "University of Toronto Scarborough: Polya's problem solving", url: "https://www.utsc.utoronto.ca/learningstrategies/polyas-problem-solving" },
    ],
    stages: [
      {
        id: "a_1",
        kind: "practice",
        title: "Understand the problem",
        lesson:
          "George Pólya's classic checklist has four phases: understand the problem, make a plan, carry out the plan, look back. Start by saying what is asked, what you know and what is unknown. Example: Rina buys 3 notebooks at Rp 12,500 each and pays Rp 50,000. How much change does she get?",
        practice:
          "For the example, write what is known and what is asked, in your own words, before calculating.",
      },
      {
        id: "a_2",
        kind: "practice",
        title: "Make a plan and do it",
        lesson:
          "A plan is the steps you will take. Here: multiply price by number, then subtract from the payment. Carry it out one step at a time and write each step.",
        practice:
          "Solve the notebook example. Then check: the answer is Rp 12,500 in change (3 x 12,500 = 37,500, and 50,000 - 37,500 = 12,500).",
      },
      {
        id: "a_3",
        kind: "practice",
        title: "Look back and check",
        lesson:
          "Look back means testing whether the answer makes sense and whether you can check it another way. Example: after a 20 percent discount a shirt costs Rp 120,000. What was the original price? Plan: the price is 80 percent of the original, so divide by 0.8.",
        practice:
          "Solve it, then check by applying a 20 percent discount to your answer. The original price is Rp 150,000, because 150,000 x 0.8 = 120,000.",
      },
      {
        id: "a_4",
        kind: "practice",
        title: "Make your own problems",
        lesson:
          "Writing a problem forces you to understand its structure. If you cannot solve a problem, try an easier related one, or draw a picture, as Pólya suggests.",
        practice:
          "Write one problem from your own life (prices, distance, time) with an answer you can check, and solve it with the four phases.",
      },
      {
        id: "a_5",
        kind: "practice",
        title: "Reuse the result and the method",
        lesson:
          "Pólya's fourth phase goes beyond checking the answer: he urges reflecting on what worked, what did not, and other problems where the same solution or method might be useful. Methods transfer to new problems; answers usually do not.",
        practice:
          "Take a problem you solved earlier and find one new problem where the same method applies. Solve it, then write down what transferred and what you had to change.",
      },
      {
        id: "a_7",
        kind: "practice",
        title: "Check the solver's steps, not just the answer",
        lesson:
          "Solver apps and chatbots can show worked steps for a math problem, and the steps can be wrong even when the final answer looks right. Use them to check your own solution or to see a method you missed, not to skip the solving. If you cannot explain each step, you have the answer but not the skill.",
        practice:
          "A fictional solver says: '2x + 6 = 20, so 2x = 26, so x = 13.' Find the wrong step, correct it, and solve the equation yourself. Then write one line about how you would check the corrected answer without any tool.",
      },
      {
        id: "a_8",
        kind: "practice",
        title: "Compare two offers by unit price",
        lesson:
          "Two offers are rarely comparable as written. A 5 kg bag and a 1 kg bag, a plan with 20 GB and one with 50, a monthly rent and a nightly rate: the number that decides is the price per unit, and the unit has to be the one you actually use. Divide the price by the quantity in the same unit, compare, then check the winner against how much you will really consume, because the cheaper unit price is the wrong answer if it buys more than you can finish.",
        practice:
          "Take two real offers you could actually choose between, such as two sizes of the same product or two plans. Work out the price per unit for each in the same unit, write which is cheaper and by how much, then write the one case where the more expensive one would still be the better buy.",
      },
      {
        id: "a_6",
        kind: "milestone",
        title: "Milestone: a mixed set, reviewed",
        lesson:
          "Practicing one problem type at a time hides whether you can choose a strategy yourself. A mixed set forces Pólya's first two phases, understanding the problem and making a plan, to do real work.",
        milestone:
          "Solve a mixed set of problems across different topics, with no hint about which method to use. Review every error with a teacher or mentor, who signs off on the review.",
      },
      {
        id: "ma-real",
        kind: "practice",
        title: "No maths certificate, and a national olympiad that exists",
        lesson:
          "Indonesia does not certify mathematicians, and there is no credential to sit at the end of this path. The competition does exist: ONMIPA-PT, the national olympiad in mathematics and natural sciences for university students, run by the higher education ministry since 2009, with a written round and a final, and mathematics as one of its fields. It is entered through your university, which selects and registers its team, so the honest requirement is being enrolled. For anyone not at a university the route is the school olympiad system, and both are competitive exams in proof and problem solving rather than certificates.",
        practice:
          "Do one past ONMIPA paper under the clock: pick a year, sit the mathematics round in the time it allows, with no notes, then mark it against the published solutions. Write the score, and for each problem you missed, whether the gap was the idea, the technique or the proof. Done means the paper is sat under time, the score is written, and each miss is labelled with one of those three.",
        tools: [
          { label: "ONMIPA-PT, Kemdiktisaintek: the competition and its 2026 information", url: "https://kompetisicerdas.kemdiktisaintek.go.id/onmipa-pt/", note: "read 29 Dec 2026: mathematics among the fields, entry through the university" },
        ],
      },
    ],
  },
  {
    id: "chess", short: "Chess", icon: '<circle cx="12" cy="6" r="3"/><path d="M9 20h6 M10 9l-1 11 M14 9l1 11 M8 14h8"/>',
    title: "Chess",
    tagline: "Patterns first, then games",
    status: "prototype",
    note:
      "Beginner chess basics. This does not replace playing and reviewing real games or learning from a coach.",
    sources: [
      { label: "FIDE Laws of Chess", url: "https://handbook.fide.com/chapter/LawsOfChess" },
      { label: "FIDE Arbiters' Manual (stalemate)", url: "https://arbiters.fide.com/wp-content/uploads/Publications/Manual/Arbiters_Manual_2025.pdf" },
      { label: "Chess.com: Opening principles", url: "https://www.chess.com/article/view/learn-chess-opening-principles" },
      { label: "Silver Knights: Opening principles", url: "https://chessacademy.com/blogs/chess-lessons/beginner-1-lesson-7-opening-principles" },
    ],
    stages: [
      {
        id: "x_1",
        kind: "practice",
        title: "Board, pieces and moves",
        lesson:
          "Chess is played between two players who move alternately on a square board, and White moves first (FIDE Laws). Each piece type moves in its own way: king, queen, rook, bishop, knight and pawn. Learn them one piece at a time.",
        practice:
          "Set up a board and move each piece type around it until you can say where it can go without looking it up.",
      },
      {
        id: "x_2",
        kind: "practice",
        title: "Checkmate and stalemate",
        lesson:
          "The goal is checkmate: the opponent's king is attacked and cannot escape. If the player to move has no legal move and the king is not in check, the game is a stalemate and is drawn, per the FIDE Arbiters' Manual. A common beginner mistake is stalemating an opponent you are winning against.",
        practice:
          "Set up king and queen against a lone king and practice trapping it. Notice the positions where you would accidentally cause stalemate.",
      },
      {
        id: "x_3",
        kind: "practice",
        title: "Opening principles",
        lesson:
          "Three goals for the first 10 to 15 moves: control the center, develop your pieces from the back rank, and castle to make your king safer.",
        practice:
          "Play the first ten moves of a game aiming only at those three goals. Write down which you did.",
      },
      {
        id: "x_4",
        kind: "practice",
        title: "Check for threats",
        lesson:
          "Before every move ask: what is my opponent threatening now, and does my move leave a piece unprotected? Most beginner games are decided by pieces left hanging.",
        practice:
          "In your next game, before each move say aloud what the opponent threatens. Count how often it changed your move.",
      },
      {
        id: "x_6",
        kind: "practice",
        title: "Analyze with engines after the game",
        lesson:
          "Chess engines are the standard tool for post-game analysis: after a game, they show where the evaluation turned and what was missed. Using an engine during a game, online or over the board, is cheating and is treated that way by platforms and federations. The engine's job is to teach you after the fact, not to play for you.",
        practice:
          "Take one of your recent games, or a fictional short game, and pick the move you were least sure about. First write down your own analysis of the alternatives, then list two questions you would ask an engine about that position, such as which candidate move it prefers and why the evaluation changed.",
      },
      {
        id: "x_5",
        kind: "practice",
        title: "Play and review",
        lesson:
          "Play whole games, then review the moment it went wrong. Even a quick look at where you lost a piece teaches more than another game right away.",
        practice:
          "Play three games. For each, write down the move where the game turned and what you would do differently.",
      },
      {
        id: "ch-real",
        kind: "practice",
        title: "No chess licence: a national rating and the national championship",
        lesson:
          "Chess has no credential to hold. What it has is a rating, and in Indonesia the record is the national rating list kept by PERCASI, the federation, alongside FIDE ratings and titles for those who play internationally. A rating is not a certificate: it is a number that moves when you play rated games, which means the way to have one is to enter rated tournaments rather than to study for an assessment. The competition is the national championship: the 51st Kejurnas, in 2026, drew the country's titled players, and it is the event that decides the national title. Entry runs through provincial federations and the qualifying events they run, so the first practical step is a rated open near you.",
        practice:
          "Play one rated tournament, or if none is near, one long game with a clock and a written score. Write your result, your new rating or your estimated one from the results, and the two positions you lost that you could have saved. Done means the games are recorded move by move, the result is written with the date, and two positions are analysed with the move you should have played.",
        tools: [
          { label: "PERCASI: the national rating list", url: "https://www.pb-percasi.com/p/blog-page_22.html", note: "read 29 Dec 2026" },
          { label: "Kejurnas Catur ke-51, 2026: the tournament record", url: "https://s1.chess-results.com/tnr1523768.aspx", note: "read 29 Dec 2026: last updated 23 October 2026" },
        ],
      },
    ],
  },
  {
    id: "branding", short: "Branding", icon: '<path d="m3 11 18-5v12L3 14v-3z M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    title: "Branding and creator",
    tagline: "Decide what you want to be known for, then show it",
    status: "prototype",
    note:
      "sanggup does not write your profiles, post for you or manage your reputation. A personal brand is what others believe about you when you are not in the room; these exercises shape only the honest input. Nothing here asks you to exaggerate, and no exercise promises jobs, followers or income. The creator stages do not create content, run your channels or promise an audience or income; growth is slow and uneven, and platform rules and algorithms change without notice.",
    sources: [
      { label: "Harvard Business Review: A New Approach to Building Your Personal Brand", url: "https://hbr.org/2023/05/a-new-approach-to-building-your-personal-brand" },
      { label: "Harvard Business Review: How to Define, Develop, and Communicate Your Personal Brand", url: "https://hbr.org/2023/09/how-to-define-develop-and-communicate-your-personal-brand" },
      { label: "WVU Eberly career center: Personal Branding", url: "https://eberly.wvu.edu/career-center-new/resources/personal-branding" },
      { label: "Indeed: What Is Personal Branding?", url: "https://www.indeed.com/career-advice/career-development/what-is-personal-branding" },
      { label: "Situation, task, action, result (STAR), overview", url: "https://en.wikipedia.org/wiki/Situation%2C_task%2C_action%2C_result" },
      { label: "Substack: How to start a newsletter and blog", url: "https://on.substack.com/p/start-a-substack-newsletter" },
      { label: "YouTube for Creators: Start and manage your channel", url: "https://www.youtube.com/creators/get-started/" },
      { label: "Medium Help Center: Write and publish a story", url: "https://help.medium.com/hc/en-us/articles/225168028-Write-and-publish-a-story" },
      { label: "Wikipedia: Market segmentation (STP)", url: "https://en.wikipedia.org/wiki/Market_segmentation" },
      { label: "Wikipedia: Positioning (marketing)", url: "https://en.wikipedia.org/wiki/Positioning_(marketing)" },
      { label: "Wikipedia: Marketing mix", url: "https://en.wikipedia.org/wiki/Marketing_mix" },
      { label: "Google Search Central: Search Essentials", url: "https://developers.google.com/search/docs/essentials" },
      { label: "Wikipedia: Search engine marketing", url: "https://en.wikipedia.org/wiki/Search_engine_marketing" },
      { label: "US FTC: Disclosures 101 for Social Media Influencers", url: "https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers" },
      { label: "Wikipedia: Trade show", url: "https://en.wikipedia.org/wiki/Trade_fair" },
      { label: "Wikipedia: Advertising", url: "https://en.wikipedia.org/wiki/Advertising" },      { label: "Wikipedia: Marketing for Deadpool (film)", url: "https://en.wikipedia.org/wiki/Marketing_for_Deadpool_(film)" },
      { label: "Wikipedia: Among Us", url: "https://en.wikipedia.org/wiki/Among_Us" },
      { label: "CNBC: How Among Us became a mega hit thanks to Twitch", url: "https://www.cnbc.com/2020/10/14/how-among-us-became-a-mega-hit-thanks-to-amazon-twitch.html" },

    ],
    stages: [
      {
        id: "br1",
        kind: "practice",
        title: "Choose what you want to be known for",
        lesson:
          "Harvard Business Review's guidance is that a personal brand starts with what you want to be known for, grounded in what you have actually done and can do. Pick an area narrow enough to be believable: 'Android apps' is a brand; 'technology' is too vague to guide anyone.",
        practice:
          "Write one sentence: 'I want to be known for ___ because I have ___.' Under it, list three real proofs: projects, talks or work that support it.",
      },
      {
        id: "br2",
        kind: "practice",
        title: "Audit your current footprint",
        lesson:
          "Your brand already exists: it is what people find when they look you up. Career-center advice, such as West Virginia University's, is to audit that footprint first, before changing anything.",
        practice:
          "In a private or logged-out browser window, search your own name. List the first five results and mark each: supports my sentence, neutral, or works against it.",
      },
      {
        id: "br3",
        kind: "practice",
        title: "Align one profile",
        lesson:
          "HBR describes a brand as something you define, develop and then communicate consistently. Start with the single profile people see first: photo, headline and short bio should all say the same thing as your sentence.",
        practice:
          "Pick one public profile and rewrite its headline and about section so they match your br1 sentence. Remove or fix anything there that contradicts it.",
      },
      {
        id: "br4",
        kind: "practice",
        title: "Show work instead of claiming it",
        lesson:
          "A brand grows through evidence, not adjectives. Publishing real work, small and regular, beats claiming qualities; Indeed's guidance likewise emphasizes demonstrating skills rather than stating them. When you tell the story behind a proof, a common structure is STAR: the Situation, the Task you owned, the Action you took and the Result, ideally with a number. It works anywhere you present achievements, from profiles to interviews. Shared skill: the same STAR structure is also practiced in <a href='#work/ca2'>the Career path</a>, as case studies and for CVs and interviews.",
        practice:
          "Publish one small piece of real work this week: a repo, a demo page, or a short post explaining something you built or learned. Add its link to the profile you aligned.",
      },
      {
        id: "cr1",
        kind: "practice",
        title: "Pick a topic and one main format",
        lesson:
          "Creators grow by being reliably about something. Choose a topic you can sustain for a year and one primary format: writing (a blog, or a newsletter on Substack, Medium or dev.to), video (YouTube or TikTok) or photos (Instagram). One main channel first; repurpose to others later.",
        practice:
          "Write your topic sentence: 'I make ___ for ___.' Pick one primary platform and list ten piece ideas you could actually finish.",
      },
      {
        id: "cr2",
        kind: "practice",
        title: "Set up a home you own",
        lesson:
          "Platforms rent you reach and can change their rules or shut down; a blog or a newsletter list is yours. Substack's own starting guide begins with claiming your home base and a clear promise to readers.",
        practice:
          "Create your base: a blog or newsletter on the platform you picked. Write a short welcome post saying what people will get and how often.",
      },
      {
        id: "cr3",
        kind: "practice",
        title: "Publish on a schedule you can keep",
        lesson:
          "Consistency beats bursts. YouTube's creator guidance emphasizes a sustainable cadence over daily uploads; the same holds for writing. A schedule you can keep for a year beats an intense month followed by silence.",
        practice:
          "Publish one piece per week for four weeks on your platform. Keep a simple log: date, topic and link.",
      },
      {
        id: "cr4",
        kind: "practice",
        title: "Read feedback, ignore vanity",
        lesson:
          "Early numbers are small and noisy. Watch signals that show real attention: replies, watch time, returning readers. Ask your first readers what helped them. Likes alone tell you almost nothing.",
        practice:
          "After your fourth piece, write down the three most useful signals you saw and one change you will test next month.",
      },
      {
        id: "mk1",
        kind: "practice",
        title: "Segment, then choose a target",
        lesson:
          "Marketing guidance describes the STP approach: divide a broad market into meaningful sub-groups, called segments, of people with shared needs, then target the segment you can serve best with a tailored strategy. Trying to reach everyone usually reaches no one in particular. Shared skill: asking people in your target group directly is <a href='#surveying/sv3'>the Surveying people path</a>.",
        practice:
          "Write down two or three segments for something you offer, with the need that defines each. Pick one target and describe one real person in it: their situation, their need and where they spend their attention.",
      },
      {
        id: "mk2",
        kind: "practice",
        title: "Position against the alternative",
        lesson:
          "Positioning is the distinct place your offer occupies in the customer's mind relative to the alternatives they already use. A position can be functional, solving a problem, symbolic, saying something about them, or experiential, feeling a certain way. A clear position is a choice: you give up being for everyone.",
        practice:
          "Write one sentence: for your target, your offer is the category that gives one distinct benefit, unlike the alternative they use now. Show it to two people in your target and note what confused them.",
      },
      {
        id: "mk3",
        kind: "practice",
        title: "Choose channels and one simple message",
        lesson:
          "The marketing mix sorts what you control into product, price, place and promotion. For a personal brand, place and promotion mean choosing the few channels your target actually uses instead of posting everywhere. Shared skill: publishing on a cadence is the creator stages in this path; measuring which channel works, with the numbers that matter, is the KPI stage in <a href='#projects/bu2'>Projects and business</a>.",
        practice:
          "Pick two channels your target already uses. Write one short message for each, in the words your target uses, and say where each reader should go next.",
      },
      {
        id: "mk4",
        kind: "practice",
        title: "Be findable in search (SEO)",
        lesson:
          "Google's own Search Essentials say appearing in search results costs nothing, whatever anyone tells you. Its key practices: create helpful, reliable, people-first content; use the words people actually search for in the title, main heading and link text; and keep links crawlable. Tactics that try to trick rankings can get a page ranked lower or omitted entirely under Google's spam policies.",
        practice:
          "Pick one page of yours. Rewrite its title and main heading using the exact words your target would type into a search box, then click every link on the page to check it works.",
      },
      {
        id: "mk5",
        kind: "practice",
        title: "Paid search ads (SEM), on paper",
        lesson:
          "Search engine marketing means paying for visibility in search results, usually pay-per-click: you choose which searches show your ad and pay when someone clicks. Paid clicks that do not lead anywhere useful are pure cost, so campaigns are planned around one action that counts. Shared skill: the words to bid on are the words your target uses, the same words SEO relies on.",
        practice:
          "With an imaginary Rp 1,000,000 budget, draft a campaign on paper: five search terms, the page each click should land on, the price per click you would accept, and the one action that counts as a conversion. No real account, no real spend.",
      },
      {
        id: "mk6",
        kind: "practice",
        title: "Paying influencers, on paper",
        lesson:
          "Paying influencers means paying people with an audience to talk about your offer. Disclosure rules vary by country: the US FTC requires a clear disclosure whenever there is a material connection, which includes payment or free products, and puts that responsibility on the influencer. Judge fit by whether their audience is your target segment, not by follower counts. Shared skill: the creator stages in this path cover building an audience of your own.",
        practice:
          "Draft a campaign plan for three imaginary influencers: why their audience matches your target, what they would say, the disclosure you would require and the total mock budget. No real outreach.",
      },
      {
        id: "mk7",
        kind: "practice",
        title: "Show up in person: booths and trade shows",
        lesson:
          "A trade show is an organized event where companies in an industry showcase and demonstrate what they offer, meet customers and partners, and watch competitors and market trends. A booth is a cost, not a guarantee: it pays off only when the show’s visitors are your target segment and you know what one conversation should lead to. Shared skill: starting and keeping those conversations is the <a href='#network/n3'>Network and community</a> path; weighing the cost against results is the KPI stage in Projects and business.",
        practice:
          "Pick one real event your target visits. On paper, plan a booth: the one thing visitors should remember, a two-sentence demo, how you would collect contacts, and a mock budget with the cost per useful conversation. No booking, no spend.",
      },
      {
        id: "mk8",
        kind: "practice",
        title: "Buy advertising, on paper",
        lesson:
          "Advertising means paying to bring attention to an offer, and it spans far more than search ads: social feeds, banners, print, radio and out-of-home. Whatever the channel, the discipline is the same: one target, one message, one action, one number that tells you whether it worked. Shared skill: search ads specifically are the SEM stage in this path.",
        practice:
          "Choose one channel from your earlier channel stage. Draft an ad buy on paper: the audience definition, the exact message, the page it lands on, the mock budget and the cost per result you would accept. No real spend.",
      },
      {
        id: "mk9",
        kind: "practice",
        title: "Sell space in what you make",
        lesson:
          "The other side of advertising: if people pay attention to your work, you can offer space in it - a sponsor slot at an event, a logo on a T-shirt, a mention in a project or product. Sponsors pay for access to your audience, so the offer only makes sense once you can say who that audience is. Selling space spends a piece of your audience's trust, so keep what you show them honest. Shared skill: finding sponsors and partners, and negotiating with them, is the <a href='#network/cb6'>Network and community</a> path.",
        practice:
          "List what you make that people pay attention to. For one item, draft an offer on paper: the slot, who it would suit, the price you would ask and what you would not allow. No real outreach.",
      },
      {
        id: "mk10",
        kind: "practice",
        title: "Draft marketing with AI, check everything",
        lesson:
          "AI can draft posts, taglines and campaign copy in bulk, which makes checking more important, not less. Verify every claim a draft makes about your product, watch for copied or generic phrasing, and keep the disclosures your channels require. Volume is cheap; a false claim in fifty posts is fifty problems.",
        practice:
          "A fictional AI draft for a coffee shop says: 'Voted the best coffee in Jakarta, our beans add years to your life.' Mark every claim that needs evidence or removal, then rewrite the post with only claims the shop could actually stand behind.",
      },
      {
        id: "mk11",
        kind: "practice",
        title: "Write the shouted headline",
        lesson:
          "Street newspaper vendors sell the paper with one shouted line: honest, sharp, and enough to make you want the story. A teaser works the same way. It raises a question the launch answers, and every word in it must be true, because a teaser that overpromises spends the trust you need at launch. Deadpool's marketing played this well with in-character teasers that told you exactly what kind of film was coming.",
        practice:
          "Take a fictional product launch. Write three one-line shouted headlines for it, then check each: is it literally true, and does the product keep the promise? Cut or fix any line that fails, and keep the strongest honest one.",
      },
      {
        id: "mk12",
        kind: "practice",
        title: "Give a real freebie",
        lesson:
          "A freebie earns attention by being genuinely useful on its own: a template, a sample chapter, a small tool, a first lesson. It lets people feel your value with almost no friction before they decide anything. A crippled demo or a bait PDF does the opposite, because the free thing is your proof of quality, not a trap.",
        practice:
          "Design a freebie for a fictional project: what it is, why a stranger would keep it even if they never pay, and what it quietly demonstrates about the paid work. Then write the one-sentence honest description you would publish with it.",
      },
      {
        id: "mk13",
        kind: "practice",
        title: "Keep a devlog",
        lesson:
          "Game developers post development logs: short, regular notes on what they built, decided and learned. A devlog keeps a project visible between launches and gives other people material to share. Among Us shipped in 2018 to modest numbers, its developers kept updating it, and in 2020 it surged after Twitch streamers picked it up; the devlog did not cause that surge, but the game was still alive and improving when the moment came.",
        practice:
          "Draft two devlog entries for a fictional week of work on a project: each with one decision, one lesson and one screenshot-worthy moment described in words. Keep them short enough to actually publish weekly.",
      },
      {
        id: "mk14",
        kind: "practice",
        title: "Design so it can spread",
        lesson:
          "Some products are built to be shared. Among Us is played in groups, so every session naturally brings in new players; Deadpool's campaign used an in-character voice people wanted to quote. You control the shareable design: the moment worth screenshotting, the invite that is easy to send. You do not control timing, creators or luck, and no design guarantees a hit. Use only media you have rights to, and treat case-study stories as reported accounts, not recipes.",
        practice:
          "Sketch one shareable moment for a fictional product: what a user would screenshot or send to a friend, and what makes it easy to share. Then list two things in your control and two that are not, to keep the plan honest.",
      },
      {
        id: "cr5",
        kind: "milestone",
        title: "Milestone: one month, four pieces",
        lesson:
          "The first month is the filter most people fail. Finishing it, with an honest review of what worked, is the real beginning of being a creator.",
        milestone:
          "Complete four weeks of scheduled publishing plus a written review of what worked. A fellow creator or mentor checks your log and signs off.",
      },
      {
        id: "mk-real",
        kind: "practice",
        title: "The marketing certificate, and a logo competition to enter",
        lesson:
          "Branding has a work-competency certificate in Indonesia: a BNSP-licensed body for digital marketing certifies six schemes, including search engine optimisation as a cluster, assessed against the national standard. It is optional and it is narrower than branding, covering the channels and the measurement rather than the identity work. Nothing in law requires it. The competition is a sayembara, an open design call, and they are real and frequent: Kadin Indonesia, the chamber of commerce, ran one in August 2026 for its 58th anniversary logo, open to the public and free to enter, and ministries and associations run the same kind of call. A sayembara is judged on a brief and a deadline, which is exactly the shape of client work.",
        practice:
          "Enter one open sayembara, or build the entry as if it were open. Take a real brief, write the one-sentence idea, produce three logo directions, and choose one with a written reason tied to the brief. Then register for the next sayembara you can find and note its deadline. Done means three directions exist, one is chosen with its reason, and either an entry is submitted or a deadline is written down.",
        tools: [
          { label: "BNSP: LSP Digital Marketing Indonesia, six schemes", url: "https://bnsp.go.id/index.php/lsp/digital-marketing-indonesia", note: "read 29 Dec 2026" },
          { label: "Kadin Indonesia: the 58th anniversary logo competition, August 2026", url: "https://kadin.id/acara/sayembara-desain-logo-hut-kadin-indonesia-ke-58-dan-fotografi-umkm/", note: "read 29 Dec 2026: open to the public, free" },
        ],
      },
    ],
  },
  {
    id: "selfcare", short: "Self care", icon: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    title: "Self care and calm",
    tagline: "Look after your body and mind on purpose",
    status: "prototype",
    note:
      "sanggup is not a medical service and does not diagnose or treat anything. Self care supports everyday wellbeing; it does not replace professional care. A chatbot is not a therapist or a doctor. If you struggle persistently or are in crisis, contact a health professional or local emergency help. The calm stages are general wellbeing practice, not medical or mental health treatment; if you feel unsafe, hopeless or overwhelmed, contact a doctor, a mental health professional or the emergency number (119 in Indonesia, or 112 in areas that run it).",
    sources: [
      { label: "WHO: Self-care for health and well-being (fact sheet)", url: "https://www.who.int/news-room/fact-sheets/detail/self-care-health-interventions" },
      { label: "WHO: Self-care for health and well-being (Q&A)", url: "https://www.who.int/news-room/questions-and-answers/item/self-care-for-health-and-well-being" },
      { label: "NCCIH: Meditation and mindfulness, effectiveness and safety", url: "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety" },
      { label: "NCCIH: 8 things to know about meditation and mindfulness", url: "https://www.nccih.nih.gov/health/tips/8-things-to-know-about-meditation-and-mindfulness" },
      { label: "Layanan 112, Indonesia emergency call", url: "https://layanan112.komdigi.go.id/tentang" },      { label: "NHS: Get running with Couch to 5K", url: "https://www.nhs.uk/live-well/exercise/get-running-with-couch-to-5k/" },
      { label: "NHS: Sitting exercises", url: "https://www.nhs.uk/live-well/exercise/sitting-exercises/" },
      { label: "Torbay and South Devon NHS: Tai chi", url: "https://www.torbayandsouthdevon.nhs.uk/services/pain-service/reconnect2life/improving-health-and-fitness/tai-chi/" },

    ],
    stages: [
      {
        id: "sc1",
        kind: "practice",
        title: "Know what self care is",
        lesson:
          "The WHO describes self care as the things people do for their own health: daily habits like sleep, food, movement and hygiene, plus knowing when to seek professional help. It is maintenance, not indulgence, and not a substitute for care when something is wrong.",
        practice:
          "Write down your current basics: how many hours you slept last night, when you last moved your body for 20 minutes, and when you last drank water. No judgment, just the numbers.",
      },
      {
        id: "sc2",
        kind: "practice",
        title: "Protect sleep and movement",
        lesson:
          "Sleep and movement are the two levers with the largest everyday effect on mood and focus. Regular hours beat occasional long sleeps; a daily walk beats a weekly heroic workout you skip.",
        practice:
          "For three days, keep a fixed wake-up time and take one 20-minute walk. Note your energy at midday each day.",
        tools: [
          { label: "kokok", url: "https://vanipy.com/kokok/", note: "web version: an alarm rings only while its tab stays open and visible; it cannot wake the phone" },
        ],
      },
      {
        id: "sc3",
        kind: "practice",
        title: "Notice stress early",
        lesson:
          "Stress shows up in the body first: poor sleep, short temper, no appetite for things you usually enjoy. Noticing early lets you act while the fix is still small: a break, a walk, a conversation, a day with fewer commitments.",
        practice:
          "Write your three personal early-warning signs. Next to each, one small action that helps you. Share it with someone you trust.",
      },
      {
        id: "sc4",
        kind: "practice",
        title: "Ask for help as a skill",
        lesson:
          "Self care includes knowing its limit. Talking to a friend, a counselor or a doctor early is strength, not failure. The WHO frames seeking appropriate care as part of self care itself.",
        practice:
          "Save the contact of one person and one professional service you would reach out to if things got heavy. Put them somewhere you can find in ten seconds.",
      },
      {
        id: "m1",
        kind: "practice",
        title: "Sit and notice",
        lesson:
          "Mindfulness means keeping your attention on the present moment without judging it. A simple form is to focus on your breathing. NCCIH says meditation is usually considered low risk, though about 8 percent of participants in one review reported a negative effect, most often anxiety or depression, so stop if it makes you feel worse.",
        practice:
          "Sit comfortably for three minutes and follow your breath. When your mind wanders, notice it and return. Stop if it feels bad.",
      },
      {
        id: "m2",
        kind: "practice",
        title: "A small reset for stress",
        lesson:
          "Calm is easier to practice before a crisis than during one. Choose one short reset you can do anywhere, like slowing your breathing for a minute or naming five things you can see, and rehearse it when you are only mildly stressed.",
        practice:
          "Use your chosen reset three times this week at small stress moments, like a long queue. Note whether it helped.",
      },
      {
        id: "m3",
        kind: "practice",
        title: "Calm when it matters",
        lesson:
          "In a real emergency, the first job is safety and calling for help, not meditating. A rehearsed reset can help you think. If the emergency is medical or dangerous, call emergency services. In Indonesia, 119 is for medical emergencies, and 112 operates in the cities and regencies that run it.",
        practice:
          "Write a three-line personal crisis card: your reset, the numbers you would call, and one person you would contact.",
      },
      {
        id: "ex1",
        kind: "practice",
        title: "Start running gently",
        lesson:
          "The NHS Couch to 5K model works because it starts absurdly small: one minute of easy jogging alternating with walking, three times a week with rest days between, adding a little each week. Pace does not matter at the start; showing up does. This is general education, not a personal plan: anyone with a health condition or long inactivity checks with a professional first, and pain is a stop signal, not a challenge.",
        practice:
          "Plan one week of beginner walk-run sessions, real or on paper: three outings on non-consecutive days, each with a five-minute warm-up walk, then short easy jog intervals mixed with walking. After each outing, note how it felt and whether the next one should repeat or build.",
      },
      {
        id: "ex2",
        kind: "practice",
        title: "Build strength without equipment",
        lesson:
          "A squat, a push-up and a plank cover the basics, and all three scale: wall push-ups before floor push-ups, a chair squat before a deep one, a short plank before a long one. Form beats count every time; ten careful repetitions help, thirty sloppy ones mostly teach your joints a bad habit. Rest days are when muscles actually rebuild, so alternate days rather than daily maxing.",
        practice:
          "Design a ten-minute no-equipment routine, real or on paper: one leg move, one push move and one hold, each at the easiest honest version, two rounds with rest between. Try it once and write which version of each move was right for you, and what you would adjust.",
      },
      {
        id: "ex3",
        kind: "practice",
        title: "Try gentle movement: tai chi and chair exercise",
        lesson:
          "Not all exercise needs sweat or a gym. Tai chi is slow, controlled movement that NHS guidance links to better balance and flexibility, and it suits beginners because it is low impact. Chair-based exercise goes further: the NHS sitting exercises are done seated on a stable chair without wheels, for people who are less mobile or returning after a long break, with a GP check advised if unsure. The ads promising transformation oversell them; the real value is gentle, repeatable movement almost anyone can start.",
        practice:
          "Pick one gentle option, real or imagined: a ten-minute beginner tai chi follow-along, or a short set of NHS sitting exercises. Write which one fits you or someone you know, when in the day it would happen, and one thing that would tell you it is working after two weeks.",
      },
      {
        id: "sc-wish",
        kind: "practice",
        title: "Make a wish come true, in five steps",
        lesson:
          "A wish is something you want rather than something you owe, so nobody is waiting for it and no deadline arrives on its own. What closes the gap between wanting and doing is not wanting harder: it is five lines written down, each small enough to do in an evening, and each one checkable by someone else. They are the wish in one sentence with a date, the one thing most likely to stop you, the next action tied to a time and a place, the restart for the day you miss, and a weekly look where you decide to keep going, change it or let it go. Wanting is where a wish starts and it is not one of the five. The research behind each step, with its numbers and where it is thin, is on the Kaji page linked below; this stage is the doing.",
        practice:
          "Take one real wish, something you want and nobody is waiting for, and write the five lines. 1. The wish in one sentence, with a date someone else could check: \"by the end of March I can play one song from start to finish\", not \"learn guitar\". 2. The one thing most likely to stop you, named as it would meet you tomorrow. 3. The next action as an if-then with a time and a place: \"if it is Tuesday 20:00, then I sit down with it for 15 minutes\". 4. The restart: \"if I miss a day, then the next day I do five minutes\". 5. A weekly slot, same day and time, where you read the five lines and decide: keep going, change it, or let it go. Done means all five are written, the date is one you could check, and the weekly slot is somewhere you will see it. If a weekly look ends with you letting the wish go, that is the step working: a wish you will not pay for is competing with the ones you will.",
        tools: [
          { label: "Kaji: what it takes to make a wish come true", url: "https://vanipy.com/kaji/make-a-wish-come-true/", note: "the five steps, the studies behind each, and where the evidence is thinner than the advice sounds" },
        ],
      },
      {
        id: "sc-real",
        kind: "practice",
        title: "No credential for self care, and none should exist",
        lesson:
          "There is no credential for self care and no competition in it, and that is the correct state of things. The credentials in this field belong to clinicians, and they are not a self-care qualification: a clinical psychologist needs a psychology degree, a professional programme and a registration with the health council before treating anyone, and the practice licence that follows is issued for practising on other people. A self-care path cannot hand out any of that, and a certificate claiming to would be selling something. This path's own note already says it is not a medical service. What is left to measure is the thing the stages ask for: whether the practice happened, on the days it was supposed to.",
        practice:
          "Write the two practices you actually keep, the ones that survive a bad week, and the trigger for each: after what, at what time, for how long. Then keep them for fourteen days and mark each day. Done means fourteen days are marked, the two practices are named with their triggers, and you have written one line on which day failed and what was different about it. If the reason you are here is a symptom rather than a habit, the honest step is a clinician, not this path.",
        tools: [
          { label: "What a clinical psychologist is, and what a practice licence is for", url: "https://www.ipkindonesia.or.id/siapa-yang-dapat-disebut-psikolog-klinis/", note: "read 29 Dec 2026: the degree, the registration and the licence, all for treating others" },
        ],
      },
    ],
  },
  {
    id: "speaking", short: "Speaking", icon: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0 M12 17v4 M8 21h8"/>',
    title: "Public speaking and presentation",
    tagline: "From nervous reading to a talk that lands, with slides that help",
    status: "prototype",
    note:
      "sanggup cannot listen to your talk, coach your delivery or make your slides. Speaking improves in front of real people, and what to show on a slide and what to cut is judgment that does not change with the tool. These stages are general education, not a design qualification. Toastmasters clubs and similar groups give live feedback this app cannot.",
    sources: [
      { label: "Toastmasters International: Public Speaking Tips", url: "https://www.toastmasters.org/en-us/resources/public-speaking-tips" },
      { label: "Toastmasters International: How to Write and Deliver a Speech", url: "https://www.toastmasters.org/resources/public-speaking-tips/how-to-write-and-deliver-a-speech" },
      { label: "Toastmasters International: practice and evaluation clubs", url: "https://www.toastmasters.org/" },
      { label: "Sheffield Hallam University: Presentation Skills, Structure and formatting", url: "https://libguides.shu.ac.uk/presentations/Structure" },
      { label: "University of Sussex Skills Hub: Presentations, seminars and group work", url: "https://www.sussex.ac.uk/skills-hub/presentations-and-group-work" },
    ],
    stages: [
      {
        id: "sp1",
        kind: "practice",
        sub: "talk",
        title: "One message, one audience",
        lesson:
          "Toastmasters' first guidance: know your audience and your material. A talk is not everything you know; it is one message for one group. If you cannot say the message in one sentence, the audience cannot repeat it either.",
        practice:
          "Pick a real upcoming occasion or an imagined one. Write: the audience, the one sentence they should remember, and why they should care.",
      },
      {
        id: "sp2",
        kind: "practice",
        sub: "talk",
        title: "Structure it",
        lesson:
          "The classic shape works: tell them what you will say, say it, tell them what you said. Opening earns attention, body carries two or three points with examples, close returns to the one message.",
        practice:
          "Outline your talk on one page: opening line, three points with one example each, closing line. Full sentences only for the first and last lines.",
      },
      {
        id: "sp3",
        kind: "practice",
        sub: "talk",
        title: "Practice aloud, not in your head",
        lesson:
          "Silent reading hides problems. Practicing aloud reveals the sentence you cannot say and the section that runs long. Recording yourself once is uncomfortable and worth it: you hear your real pace and filler words.",
        practice:
          "Deliver your talk aloud twice, timing both. Record the second on your phone, listen back once, and write the two changes you will make.",
      },
      {
        id: "sp5",
        kind: "practice",
        sub: "talk",
        title: "Open strong, end with a call to action",
        lesson:
          "Toastmasters' speech guide says you have about 30 seconds to capture attention before listeners tune out, and recommends opening with a story, especially one with conflict. Its outline advice ends with a conclusion that emphasizes your one message and asks the audience to actually do something with it.",
        practice:
          "Rewrite the first 30 seconds and the closing lines of your talk: a vivid opening story and one specific call to action. Test both on one listener and keep what lands.",
      },
      {
        id: "sp6",
        kind: "practice",
        sub: "talk",
        title: "Get a talk reviewed, then try again",
        lesson:
          "Speaking improves through a feedback loop: deliver a talk, ask for a review of that specific attempt, apply the feedback, and try again. Reviewers are everywhere once you look: a colleague, a friend, or a club built for this, like Toastmasters, where members practice and evaluate each other. A chatbot can also critique a transcript and is useful for rehearsal, but it cannot hear your delivery, so its review complements a person's assessment rather than replacing it. The milestone sign-off in this path still comes from a human reviewer.",
        practice:
          "Record or draft a two-minute talk on any topic. Ask one person to review that specific attempt with two questions: what landed, and what to change first. Optionally ask a chatbot for feedback on the text and compare. Apply one piece of feedback and deliver the talk again.",
      },
      {
        id: "sp4",
        kind: "milestone",
        sub: "talk",
        title: "Milestone: speak to real people",
        lesson:
          "A talk only exists in front of people. Nerves are normal; Toastmasters notes that even experienced speakers feel them and convert them to energy through preparation.",
        milestone:
          "Deliver your talk to a real audience, even three people, in person or on a call. A listener confirms what your one message was and signs off.",
      },
      {
        id: "pr1",
        kind: "practice",
        sub: "slides",
        title: "Purpose before slides",
        lesson:
          "University presentation guides start before any software: what should the audience think, know or do afterwards, and how long do you have. The deck exists to serve that purpose; anything that does not is decoration.",
        practice:
          "For a real or imagined presentation, write the one action or takeaway you want, the time limit, and three things this audience already knows.",
      },
      {
        id: "pr2",
        kind: "practice",
        sub: "slides",
        title: "Story before design",
        lesson:
          "Structure guides recommend a clear beginning, middle and end: set up the problem, walk through your points in an order a listener can follow, land on the takeaway. If the story works as bullet points on paper, it will work as slides.",
        practice:
          "Write your presentation as a plain outline: problem, three points in order, takeaway. No software yet.",
      },
      {
        id: "pr3",
        kind: "practice",
        sub: "slides",
        title: "Slides support, they do not read",
        lesson:
          "Slides are for the audience, not a teleprompter for you. One idea per slide, few words, readable from the back; your sentences live in your mouth and your speaker notes. If people read your slides, they are not listening to you.",
        practice:
          "Turn your outline into slides: one idea each, at most a short headline and one image or figure per slide. Delete every slide that only repeats what you will say.",
      },
      {
        id: "pr5",
        kind: "practice",
        sub: "slides",
        title: "Rehearse for real, plan for questions",
        lesson:
          "Sussex's Skills Hub notes that a presentation rarely ends with the conclusion, because a question-and-answer section usually follows, and that you can practise your delivery several times before the real event. It suggests budgeting slides per section and leaving time for questions.",
        practice:
          "Do two full timed run-throughs, aloud and on your feet. Then write down the three questions you would least like to be asked and prepare an honest answer for each.",
      },
      {
        id: "pr6",
        kind: "practice",
        sub: "slides",
        title: "Check AI-drafted slides before you present",
        lesson:
          "AI tools can draft a whole deck from a prompt, including numbers and sources that may not exist. Before you present, verify every figure and quote against its real source, and rewrite the story so you can defend every slide without notes. The audience holds you responsible for the content, not the tool.",
        practice:
          "A fictional AI deck claims: 'Sales grew 340 percent after the redesign, according to a 2025 Nielsen study.' Write down what you would verify before showing it, what you would do if the study cannot be found, and a replacement headline you could stand behind.",
      },
      {
        id: "pr4",
        kind: "milestone",
        sub: "slides",
        title: "Milestone: present for real",
        lesson:
          "A presentation is finished when it lands with an audience and survives their questions. Rehearsing with the actual slides once, standing, catches most failures cheaply.",
        milestone:
          "Rehearse once aloud with your slides, then present to a real audience and take questions. An attendee confirms the takeaway landed and signs off.",
      },
      {
        id: "sp-real",
        kind: "practice",
        title: "No speaking certificate: a contest ladder instead",
        lesson:
          "Public speaking has no credential in Indonesia, and the thing people mistake for one is a Toastmasters award. The Distinguished Toastmaster title is real and it is earned by completing a programme inside a club, but it is a recognition from an organisation, not a credential that a regulator or an employer has to accept, and nobody needs it to speak. The competition is real and it is a ladder: Toastmasters runs speech contests from club to area to division to district, and District 87 covers Indonesia along with Brunei, East Malaysia and Timor-Leste, with an annual conference where the district final is held. The other route is an open contest, and either way the entry is a five to seven minute speech that has been rehearsed and judged.",
        practice:
          "Enter one contest at the lowest rung you can reach: your club, your campus, or an open competition. Write the speech to the format's time limit, rehearse it three times on camera, and enter. Done means the speech is written to length, three recordings exist, and either an entry is submitted or you have written the date of the next club contest and asked to be on the list.",
        tools: [
          { label: "Toastmasters District 87: Brunei, East Malaysia, Indonesia and Timor-Leste", url: "https://d87toastmasters.org/", note: "read 29 Dec 2026: the district and its conference" },
        ],
      },
    ],
  },
  {
    id: "surveying", short: "Surveying", icon: '<path d="M9 11l3 3 8-8 M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
    title: "Surveying people",
    tagline: "Ask questions well and learn what people actually think",
    status: "prototype",
    note:
      "sanggup does not run surveys or collect responses for you. Survey results depend heavily on who you asked and how you asked; small informal polls show direction, not proof. Respect privacy and consent when you collect people's answers.",
    sources: [
      { label: "Pew Research Center: Writing survey questions", url: "https://www.pewresearch.org/writing-survey-questions/" },
      { label: "Pew Research Center: U.S. Surveys methods", url: "https://www.pewresearch.org/our-methods/u-s-surveys/" },
      { label: "PingPolls: documented method and limits (vendor source)", url: "https://pingpolls.com/whitepaper" },
      { label: "Kaji: conversational surveys, pairwise choice and timing limits", url: "https://vanipy.com/kaji/pingpolls/" },
    ],
    stages: [
      {
        id: "sv1",
        kind: "practice",
        title: "Start from a decision",
        lesson:
          "A survey exists to inform a decision: what you will do differently depending on the answers. If no answer would change anything, the survey is decoration. Define the decision, then what you need to learn, then who can tell you. Shared skill: surveying an audience for marketing is also practiced in <a href='#branding/mk1'>Branding and creator</a>.",
        practice:
          "Pick a real question from your work or community. Write the decision it informs, the one thing you need to learn, and the group of people whose answers would settle it.",
      },
      {
        id: "sv2",
        kind: "practice",
        title: "Write questions people can answer",
        lesson:
          "Pew Research's guidance: ask one thing at a time, use words your respondents use, and avoid leading phrasing that pushes an answer. A confusing or loaded question measures your wording, not their opinion. Test questions on one or two people before sending them widely.",
        practice:
          "Draft five questions for your survey. Read them aloud to one person from your target group and watch where they hesitate. Rewrite the two weakest.",
      },
      {
        id: "sv3",
        kind: "practice",
        title: "Who answers matters more than how many",
        lesson:
          "A hundred answers from your friends tell you about your friends. Sampling is about reaching the mix of people whose views you claim to describe, and nonresponse bias means the people who skip your survey often differ from those who answer. Report who actually answered, not just the totals.",
        practice:
          "Write down who your survey would reach by default and who it would miss. Add one concrete step that reaches a missed group.",
      },
      {
        id: "sv5",
        kind: "practice",
        title: "Pilot before you launch",
        lesson:
          "Pew Research treats pretesting as an essential step: cognitive interviews, focus groups or a small pilot show how real people actually interpret your questions before you spend your real sample. Pew also warns that earlier questions can change how people answer later ones.",
        practice:
          "Pilot your questionnaire with three people from your intended audience and watch where they hesitate or misread. Write down every change you make before the real run.",
      },
      {
        id: "sv6",
        kind: "practice",
        title: "Use AI on surveys with checks",
        lesson:
          "AI can draft survey questions and summarize answers, and both need checking. Drafted questions can be leading or double-barreled; summaries can drop minority views or invent patterns. Compare every summary against the raw answers, and never paste respondents' personal data into a chatbot.",
        practice:
          "Five fictional answers to 'What would improve the park?' are: more lights, more lights, cleaner toilets, a running track, and cheaper parking. An AI summary says 'respondents mainly want better security.' Write what the summary got right, what it dropped, and a fair one-sentence summary of your own.",
      },
      {
        id: "sv7",
        kind: "practice",
        title: "Make the next answer easy, not biased",
        lesson:
          "PingPolls uses a conversational form: one question at a time, with routing based on earlier answers. Borrow the small-step presentation, not a promise that chat makes answers true. Keep the purpose, consent, skip or exit route and relevant context visible. A friendly tone can still lead people, and hidden earlier answers can make correction harder. Pilot the same wording in a short conventional form and a conversational sequence before claiming one works better.",
        practice:
          "Use a fictional library study. Turn 'How satisfied are you with opening hours and the collection?' into two neutral questions. Sketch the next question for a visitor and for someone who has never visited. Include a skip route, a way to correct an earlier answer and no request for a name. Use fictional answers only in this prototype.",
      },
      {
        id: "sv8",
        kind: "practice",
        title: "Choose between options without forcing a false choice",
        lesson:
          "Pairwise preference questions show two options at a time instead of asking someone to rate everything highly. For three options, the complete set has three pairs; for four, six. That reduces each screen's reading load but can add work overall. Order can change a choice, and A over B plus B over C does not guarantee A over C. Keep a route for neither, equal or unsure when the study needs it, and record raw choices separately from any weighted score. PingPolls describes adaptive pair selection; this lesson does not reproduce or validate its algorithm.",
        practice:
          "Compare three fictional library improvements: longer hours, more desks and quieter rooms. Write all three pairs, then make a second version with the sides and sequence changed. Add a neither-or-unsure route. Invent an A-over-B, B-over-C, C-over-A response and explain why reporting a certain overall winner would hide a cycle.",
      },
      {
        id: "sv9",
        kind: "practice",
        title: "Treat response time as a clue, not a verdict",
        lesson:
          "PingPolls' Certiscore compares each card choice's delay with that respondent's own quicker choices. Its whitepaper calls the constants design choices, not confidence thresholds validated against labelled data. A slow answer may mean uncertainty, careful reading, a screen reader, a hard image, a notification or a slow device. Fast answers can also be careless or automated. Timing is not truth, intelligence, consent or proof of being human. With only one pair, the pick is its own reference so the documented timing adjustment has no effect. Do not exclude people or label them dishonest from speed; report the measure, its limits and sensitivity separately from raw choices.",
        practice:
          "Two fictional respondents choose the same option: one after one second, the other after six seconds while interrupted by a call. Write at least three possible explanations before calling one less confident. Then write a methods note that reports the original choices, any optional timing analysis and who the sample misses. No timer, biometric inference, AI analysis or real-response collection is added to sanggup.",
      },
      {
        id: "sv4",
        kind: "milestone",
        title: "Milestone: run one small survey",
        lesson:
          "A finished survey reports honestly: the question, who answered, how many, what they said, and what it cannot tell you. Direction from thirty honest answers beats false precision from a biased thousand.",
        milestone:
          "Run your survey with a real group, collect at least ten responses, and write a short summary: what you asked, who answered, what you learned, and the limits. Someone from the surveyed group reads it and signs off that it represents the answers fairly.",
      },
      {
        id: "sv-real",
        kind: "practice",
        title: "Survey work has a certificate, and no contest",
        lesson:
          "Survey and market research work has a work-competency certificate in Indonesia: the scheme for managing market research, assessed against the national standard by a licensed body, covering the design of a study, the collection, the analysis and the report. It is optional and nothing in law requires it; it is what an agency or a procurement process may ask for, and it is the closest thing this field has to a qualification. No competition exists for it: no organiser runs a judged contest between surveys, and the honest test is the one this path already uses, whether a real study produced a result that changed a decision. Sanggup runs no surveys and collects nothing, which this path states.",
        practice:
          "Run one small real study end to end and keep the four artefacts: the question and who it is for, the sampling you actually did with the number of people, the raw responses, and the one-page result with the decision it changed. Done means all four exist, the sample size is real rather than planned, and the result says plainly what it cannot support.",
        tools: [
          { label: "The market research management scheme, in use at an LSP", url: "https://news.bsi.ac.id/berita/mahasiswa-program-studi-manajemen-universitas-bsi-ikuti-uji-kompetensi-bnsp-dengan-skema-pengelolaan-riset-pasar/", note: "read 29 Dec 2026: BNSP and LSP Bina Sarana Informatika" },
        ],
      },
    ],
  },
  {
    id: "teaching", short: "Teaching", icon: '<path d="M22 10L12 5 2 10l10 5 10-5z M6 12.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/>',
    title: "Teaching and mentoring",
    tagline: "Help someone learn to do what you can do",
    status: "prototype",
    note:
      "sanggup does not teach for you or assess your learner. Teaching and mentoring involve real people's time and confidence, so adjust to the learner in front of you. These stages are general education drawn from published university teaching and mentoring guidance.",
    sources: [
      { label: "Carnegie Mellon Eberly Center: Teaching Principles", url: "https://www.cmu.edu/teaching/principles/teaching.html" },
      { label: "UNC Center for Faculty Excellence: Faculty Mentoring Toolkit, Mentor", url: "https://cfe.unc.edu/faculty-mentoring-toolkit/mentor/" },
    ],
    stages: [
      {
        id: "tm1",
        kind: "practice",
        title: "See from the learner's side",
        lesson:
          "Carnegie Mellon's Eberly Center starts its teaching principles with prior knowledge: what a learner already knows, and wrongly believes, shapes everything they can absorb. Expertise makes your own steps invisible to you, so teaching begins by recovering what a beginner does not know.",
        practice:
          "Pick one skill you do easily. Do it once slowly and write down every step and assumption a beginner would miss. Ask one beginner what they find confusing about it.",
      },
      {
        id: "tm2",
        kind: "practice",
        title: "Show, then let them do",
        lesson:
          "The Eberly principles tie learning to practice with feedback: people learn skills by doing them, not by watching. A demonstration sets the target, but the learner's own attempt is where the teaching happens. If you write your steps down, that note doubles as a small standard operating procedure the learner can follow without you. Shared skill: SOPs are also practiced in <a href='#network/cb5'>Network and community</a>.",
        practice:
          "Demonstrate your skill once, narrating your steps. Then have the learner do it while you watch. Give one correction at a time and let them retry between corrections.",
      },
      {
        id: "tm3",
        kind: "practice",
        title: "Feedback that lands",
        lesson:
          "Useful feedback is specific, timely and about the work, not the person: what worked, what to change next, in words the learner can act on. University mentoring guides add the longer arc: agree on goals, check in regularly, and let the learner own their growth.",
        practice:
          "Give feedback on one real attempt using the shape: one thing that worked, one thing to change next, nothing else. If you mentor someone over time, write the goal and the next check-in date.",
      },
      {
        id: "tm5",
        kind: "practice",
        title: "Align goal, practice and check",
        lesson:
          "Carnegie Mellon's Eberly Center says effective teaching aligns three components: clear learning objectives, activities that give goal-oriented practice, and assessments that let learners demonstrate the objective and receive targeted feedback. Practicing one thing while checking another is a common way teaching fails.",
        practice:
          "For one skill you want to teach, write a single sentence each for the objective, the practice activity and the check. Show all three to a colleague and fix any mismatch they spot.",
      },
      {
        id: "tm6",
        kind: "practice",
        title: "Draft exercises with AI, verify before teaching",
        lesson:
          "AI can draft quiz questions, worked examples and feedback quickly, and a share of them will be wrong: plausible questions with incorrect answer keys. Verify every item before a learner sees it, and keep real learner data out of chatbots; practice with fictional students. Your name is on the lesson, so the checking is yours.",
        practice:
          "A fictional AI quiz asks: 'What is the capital of Australia?' with the answer key 'Sydney'. Find the error, fix the item, and write one more question with its correct answer. Then note what you would check in a ten-question AI quiz before using it.",
      },
      {
        id: "tm7",
        kind: "practice",
        title: "Teach in front of a reviewer",
        lesson:
          "Teaching improves when someone watches: run a short session, ask the observer where learners got lost and what to change, then teach it again differently. Learners themselves are reviewers too, and AI can help you rehearse explanations of a topic, but only the people in the room can tell you whether they actually learned. The milestone sign-off in this path still comes from a person.",
        practice:
          "Teach a five-minute explanation of anything to one person. Ask them two questions afterward: what was clear, and where did I lose you? Reteach the weak part in a different way and note which explanation landed better.",
      },
      {
        id: "tm4",
        kind: "milestone",
        title: "Milestone: teach one real skill",
        lesson:
          "You have taught something when the learner can do it without you. That is a higher bar than explaining, and it is the bar that matters.",
        milestone:
          "Teach one real skill to a real person until they can do it unaided. The learner demonstrates the skill without your help and signs off.",
      },
      {
        id: "tm-real",
        kind: "practice",
        title: "The teaching certificate, which the law requires, and the national award",
        lesson:
          "Teaching is one of the fields where the credential is required by law: a teacher in a formal school must hold a teaching certificate, and the route to it is the professional teacher education programme, PPG, which takes two semesters, includes teaching practice, a leadership project and mentoring, and ends with the certificate and a registration number. Entry needs a bachelor's degree, in education or not, and the programme runs separate routes for new teachers and for serving ones. The competition is the ministry's teacher award, Apresiasi GTK, which selects teachers and education staff nationally each year on documented practice, with categories including transformative work; it is judged on what a teacher did in a school, not on a performance.",
        practice:
          "If you teach in a formal school without the certificate, write the PPG route you are eligible for, its entry requirements and the next intake date. If you teach outside formal schooling, write what you would submit instead: one practice you changed, the evidence it worked, and the students it affected. Done means the page names the route or the practice, with a date or a number attached, and one line says which of the two the law actually requires of you.",
        tools: [
          { label: "PPG for new teachers, Kemendikdasmen: route, duration and certificate", url: "https://ppg.kemendikdasmen.go.id/ppg-calon-guru-2026", note: "read 29 Dec 2026" },
          { label: "Apresiasi GTK 2026, Kemendikdasmen: the national teacher award", url: "https://penghargaan.gtk.kemendikdasmen.go.id/apresiasi", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "negotiation", short: "Negotiation", icon: '<path d="M17 3l4 4-4 4 M21 7H9 M7 21l-4-4 4-4 M3 17h12"/>',
    title: "Negotiation",
    tagline: "Reach agreements both sides can keep",
    status: "prototype",
    note:
      "sanggup does not negotiate for you or advise on specific deals. Real negotiations involve money, jobs and relationships; for legal or high-stakes matters, get professional advice. Sponsor and partner negotiation has its own stage in the <a href='#network/cb7'>Network and community</a> path; this path is the general skill.",
    sources: [
      { label: "Program on Negotiation at Harvard Law School: What is BATNA?", url: "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/" },
      { label: "Program on Negotiation at Harvard Law School: Bargaining with Your BATNA in Mind", url: "https://www.pon.harvard.edu/daily/batna/negotiation-and-bargaining-with-your-batna-in-mind/" },
      { label: "Program on Negotiation at Harvard Law School: Listening skills for maximum success", url: "https://www.pon.harvard.edu/daily/negotiation-skills-daily/listening-skills-for-maximum-success/" },
    ],
    stages: [
      {
        id: "ng1",
        kind: "practice",
        title: "Know your walk-away",
        lesson:
          "Harvard's Program on Negotiation centers preparation on the BATNA, your best alternative to a negotiated agreement. Your power in a negotiation is how good your no is: if walking away is fine, you can hold out for a good yes. Decide your BATNA and your walk-away point before you talk numbers. Shared skill: sponsorship negotiation is also practiced in <a href='#network/cb7'>Network and community</a>, with its own stage.",
        practice:
          "Pick one real negotiation ahead of you, small is fine. Write your best alternative if no deal happens, the worst outcome you would accept, and one step that would improve your alternative.",
      },
      {
        id: "ng2",
        kind: "practice",
        title: "Prepare interests, not positions",
        lesson:
          "A position is what someone demands; an interest is why they want it. Preparation means listing both sides' interests: money, time, risk, reputation, relationship. Trades between different interests are where agreements come from, and guessing the other side's interests beats rehearsing your own arguments.",
        practice:
          "For your ng1 negotiation, write your three interests and your honest guess of their three. Mark one thing cheap for you to give that they may value.",
      },
      {
        id: "ng3",
        kind: "practice",
        title: "Trade, do not just concede",
        lesson:
          "In the conversation, open with a supportable position, ask questions before countering, and trade instead of conceding: 'if you need X, then I need Y'. Silence after an offer is allowed. Any agreement needs a clear write-up of who does what by when, or it is not finished.",
        practice:
          "Rehearse the negotiation aloud once with a friend playing the other side, or write both sides of the likely exchange. End with the one-page write-up you would send after a yes.",
      },
      {
        id: "ng5",
        kind: "practice",
        title: "Listen actively: paraphrase and confirm",
        lesson:
          "Harvard's Program on Negotiation calls active listening one of the most powerful negotiation skills, and one most people overestimate in themselves. It is dynamic, not silent nodding: paraphrase the other side's points back and ask whether you captured their main concerns, so they can correct you before positions harden.",
        practice:
          "In your next real conversation where you want something, paraphrase the other person's position out loud and ask whether you got it right before making your case. Write down one thing you learned that you would otherwise have missed.",
      },
      {
        id: "ng6",
        kind: "practice",
        title: "Rehearse a negotiation with a reviewer",
        lesson:
          "Negotiation practice sticks when someone plays the other side: run the conversation, then ask your sparring partner where you gave ground too fast and what landed. A chatbot can role-play the counterpart for rehearsal and is useful for trying different openings, but it does not push back like a real counterpart with real stakes, so treat its sessions as warm-ups. The milestone sign-off in this path still comes from a person.",
        practice:
          "Role-play a fictional negotiation, such as splitting a project budget, with a friend or a chatbot as the counterpart. Afterward write what the counterpart said that you did not expect, and one thing you would open with differently next time.",
      },
      {
        id: "ng4",
        kind: "milestone",
        title: "Milestone: close one real negotiation",
        lesson:
          "The skill is the whole arc: preparation, conversation, written agreement. A negotiation you both keep is a success even when you got less than your opening ask.",
        milestone:
          "Complete one real negotiation, from preparation to a written agreement both sides accept: a price, terms, a split of work or a commitment. Your counterpart or a mentor confirms the agreement and signs off.",
      },
      {
        id: "ng-real",
        kind: "practice",
        title: "No negotiation credential, and a national negotiation competition",
        lesson:
          "Negotiation has no credential in Indonesia and no assessment to sit, and the competition is specific: the ALSA Indonesia Negotiation Competition, run by the law students' association, is a national contest in Bahasa Indonesia in which teams take the roles of professional negotiators on a fictional dispute, in three stages, pre-negotiation, negotiation and closing statement. It is built for law students and entered through a chapter, so an outsider enters by the student route or not at all. There is also an international negotiation competition whose national round is hosted by a law faculty, which is the same shape one level up. Both test the same thing this path teaches: the preparation before the room, and the words in it.",
        practice:
          "Write the file for one real negotiation you are about to have, in the competition's three stages: what you want and what you will settle for, what the other side wants and what they will settle for, and the opening you will say word for word. Then run it once with someone playing the other side and record what you conceded. Done means the file exists with all three stages written out, one rehearsal happened, and you can name the concession you made that you had not planned.",
        tools: [
          { label: "ALSA Indonesia Negotiation Competition: format and stages", url: "https://www.alsa-indonesia.org/ainc", note: "read 29 Dec 2026" },
        ],
      },
    ],
  },
  {
    id: "coding", short: "Coding", icon: '<path d="M8 6l-6 6 6 6 M16 6l6 6-6 6"/>',
    title: "Coding",
    tagline: "Code and the assumptions that break it",
    note: "Written exercises only: Sanggup does not run your code. You sketch the example and the fix by hand, then try it in your own tools if you want. The last twelve stages follow a Haskell course, and its chapters are optional reading: every exercise is written in the language you already use.",
    sources: [
      { label: "startup-class/setup: a 2013 EC2 setup script (read, not run)", url: "https://github.com/startup-class/setup" },
      { label: "Kaji: startup-class/setup, read", url: "https://vanipy.com/kaji/startup-class-setup/" },
      { label: "Falsehoods programmers believe about time (Noah Sussman)", url: "https://infiniteundo.com/post/25326999628/falsehoods-programmers-believe-about-time" },
      { label: "Falsehoods Programmers Believe About Geography", url: "https://ctemm.me/falsehoods/geography/" },
      { label: "Falsehoods Programmers Believe About Addresses", url: "https://ctemm.me/falsehoods/addresses/" },
      { label: "Ivo: Tokenomics of Testing deck (IDSW 2026, Indonesian)", url: "https://decks.ivokun.com/tokenomics-of-testing-bahasa-indonesia" },
      { label: "Vincent Koc: Making OpenClaw CI faster and 95% cheaper (measured, caveated follow-up)", url: "https://vincent.build/openclaw-ci-cost-reduction/" },
      { label: "Kaji: The Bugs Were Always There, the IDSW 2026 keynote read", url: "https://vanipy.com/kaji/bugs-were-always-there/" },
      { label: "Netflix concurrency-limits (example library, Java)", url: "https://github.com/Netflix/concurrency-limits" },
      { label: "Redis sorted sets documentation", url: "https://redis.io/docs/latest/develop/data-types/sorted-sets/" },
      { label: "NIST SP 800-38G Rev. 1 second public draft (FPE small-domain risks; draft, not certification)", url: "https://csrc.nist.gov/pubs/sp/800/38/g/r1/2pd" },
      { label: "Falsehoods Programmers Believe About Names (Patrick McKenzie)", url: "https://www.kalzumeus.com/2010/06/17/falsehoods-programmers-believe-about-names/" },
      { label: "How to deal with money in software (cs-syd.eu)", url: "https://cs-syd.eu/posts/2022-08-22-how-to-deal-with-money-in-software" },
      { label: "Wikipedia: Mars Climate Orbiter", url: "https://en.wikipedia.org/wiki/Mars_Climate_Orbiter" },
      { label: "Awesome Falsehood: the curated falsehoods list", url: "https://github.com/kdeldycke/awesome-falsehood" },
      { label: "Winny Ardhian (BRI): 'Day 1 vs Today: Turning Raw Business Requests into Shippable Software at Bank Scale', IDSW 2026 Jakarta", url: "https://idsw.dev/2026/" },
      { label: "Geirhos et al.: Shortcut learning in deep neural networks (Nature Machine Intelligence, 2020)", url: "https://www.nature.com/articles/s42256-020-00257-z" },
      { label: "Goodfellow, Shlens & Szegedy: Explaining and harnessing adversarial examples (2014)", url: "https://arxiv.org/abs/1412.6572" },
      { label: "Ilyas et al.: Black-box adversarial attacks with limited queries and information (ICML 2018)", url: "https://proceedings.mlr.press/v80/ilyas18a.html" },
      { label: "Eykholt et al.: Robust physical-world attacks on deep learning visual classification (CVPR 2018)", url: "https://openaccess.thecvf.com/content_cvpr_2018/html/Eykholt_Robust_Physical-World_Attacks_CVPR_2018_paper.html" },
      { label: "Wang et al.: On the Robustness of ChatGPT, an adversarial and out-of-distribution perspective (2023)", url: "https://arxiv.org/abs/2302.12095" },
      { label: "ProPublica: Machine Bias, the COMPAS risk-assessment investigation (2016)", url: "https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing" },
      { label: "Mansur Maturidi Arief (KFUPM): 'Pesan Systems Engineering Modern dalam Membangun Purwarupa AI ke Sistem Produksi yang Aman, Teruji, dan Layak Dipercaya', IDSW 2026 Jakarta keynote (attributed via the official agenda's 22 Nov 10:05 slot; the photographed slides carry no title card)", url: "https://idsw.dev/2026/" },
      { label: "METR: Recent Frontier Models Are Reward Hacking (June 2025)", url: "https://metr.org/blog/2025-06-05-recent-reward-hacking/" },
      { label: "AgentSpec: Customizable Runtime Enforcement for Safe and Reliable LLM Agents (Wang, Poskitt & Sun, SMU)", url: "https://github.com/haoyuwang99/AgentSpec" },
      { label: "vnvspec: machine-readable verification-and-validation specifications (KFUPM AI V&V Lab)", url: "https://ai-vnv.kfupm.io/vnvspec/" },
      { label: "BleepingComputer: Zero-click AI data leak flaw uncovered in Microsoft 365 Copilot (June 2025)", url: "https://www.bleepingcomputer.com/news/security/zero-click-ai-data-leak-flaw-uncovered-in-microsoft-365-copilot/" },
      { label: "The Register: Google's vibe-coding platform deletes user's entire drive (2025)", url: "https://www.theregister.com/software/2025/12/01/googles-vibe-coding-platform-deletes-entire-drive/1817705" },
      { label: "Anthropic: How we built Claude Code auto mode (93% of permission prompts accepted)", url: "https://www.anthropic.com/research/claude-code-auto-mode" },
      { label: "MIT AI Risk Repository", url: "https://airisk.mit.edu/" },
      { label: "Katz, Corso, Moss & Kochenderfer: Algorithms for Validation (MIT Press 2025)", url: "https://mitpress.mit.edu/9780262056014/algorithms-for-validation/" },
      { label: "Swiss cheese model (James Reason, Human Error, 1990)", url: "https://en.wikipedia.org/wiki/Swiss_cheese_model" },
      { label: "Asch: Forming impressions of personality (1946)", url: "https://gwern.net/doc/psychology/personality/1946-asch.pdf" },
      { label: "Kahneman: Thinking, Fast and Slow (2011)", url: "https://en.wikipedia.org/wiki/Thinking%2C_Fast_and_Slow" },
      { label: "Zain Fathoni: How I Shipped More Without Reading My Code (DevFest Jogjakarta 2026 slides)", url: "https://zainf.dev/fest-2026" },
      { label: "zainfathoni/cukup: the speaker's open-source recorded-time demo", url: "https://github.com/zainfathoni/cukup" },
      { label: "Zain Fathoni: (Human) Attention is All You Need, the talk's own page", url: "https://zainf.dev/idsw-2026" },
      { label: "Kristin Neff: the three elements of self-compassion", url: "https://self-compassion.org/the-three-elements-of-self-compassion-2/" },
      { label: "Theodorus Clarence: design engineering portfolio and blog", url: "https://theodorusclarence.com" },
      { label: "PAN at CLEF 2027: the shared tasks, dates TBA (read 22 Dec 2026)", url: "https://pan.webis.de/clef27/pan27-web/" },
      { label: "TIRA participant docs: submissions are sandboxed and cannot access the internet", url: "https://docs.tira.io/participants/intro.html" },
      { label: "TIRA participant guide: a submission reads $inputDataset and writes $outputDir", url: "https://docs.tira.io/participants/participate.html" },
      { label: "Kaji: stylometry and PAN, the how-to-take-part section", url: "https://vanipy.com/kaji/stylometry-and-pan/#how-to-take-part" },
      { label: "HackerRank FAQ: Run Code, Submit, and the Accepted, Wrong Answer and timeout verdicts", url: "https://www.hackerrank.com/faq/code-on-hackerrank/" },
      { label: "HackerRank: hidden test cases", url: "https://candidatesupport.hackerrank.com/articles/6052652546-hidden-test-cases" },
      { label: "TryHackMe: learning paths, from Pre Security to Cyber Security 101", url: "https://tryhackme.com/" },
      { label: "TryHackMe write-up convention as a moderator states it (community guidance, 2020)", url: "https://www.reddit.com/r/tryhackme/comments/jxtifl/guide_to_doing_writeups/" },
      { label: "TryHackMe acceptable use policy (what the rooms cover)", url: "https://tryhackme.com/legal/acceptable-use-policy" },
      { label: "Codewars: the kata library and its kyu ranks", url: "https://www.codewars.com/kata" },
      { label: "Advent of Code 2026: two-part puzzles, any language", url: "https://adventofcode.com/" },
      { label: "OverTheWire: Bandit, a wargame for absolute beginners", url: "https://overthewire.org/wargames/bandit/" },
      { label: "pwn.college: a free dojo with a belt ladder (Arizona State University)", url: "https://pwn.college/" },
      { label: "PortSwigger Web Security Academy: free, with graded labs", url: "https://portswigger.net/web-security" },
      { label: "picoCTF, now the CyLab Security Academy (Carnegie Mellon, free)", url: "https://picoctf.org/" },
      { label: "scikit-learn: precision, recall, F-measures, macro and micro averaging", url: "https://scikit-learn.org/stable/modules/model_evaluation.html" },
      { label: "An example PAN notebook paper (PAN 2026, Team ChatOnly)", url: "https://downloads.webis.de/pan/publications/papers/nagy_2026.pdf" },
      { label: "TLX, TOKI's contest platform: rated contests and upsolving", url: "https://tlx.toki.id/" },
      { label: "TLX contest archive, including the BNPC-HS mirrors open to everyone", url: "https://tlx.toki.id/contests" },
      { label: "Judgels, TOKI's contest system: batch, interactive, output-only and subtask problems", url: "https://judgels.toki.id/" },
      { label: "Jollybee, BINUS's competitive programming team (the scene, not a place to submit)", url: "https://socs.binus.ac.id/jollybee/" },
      { label: "USACO: season details, the bronze to platinum divisions, and the proctored platinum window", url: "https://usaco.org/" },
      { label: "USACO Guide: a free roadmap from bronze to platinum", url: "https://usaco.guide/" },
      { label: "Bebras Indonesia 2026: the official challenge guide (Bebras Week, registration through schools)", url: "https://bebras.or.id/v4/kegiatan/2026" },
      { label: "Latihan Bebras: the practice platform, no code involved", url: "https://latihan.bebras.or.id/" },
      { label: "Olympia.id: Bebras Indonesia practice sets in Indonesian and English (account needed)", url: "https://olympia.id/" },
      { label: "Computer Science Field Guide (University of Canterbury): chapters, interactives, teacher mode", url: "https://www.csfieldguide.org.nz/en/" },
      { label: "CS Unplugged: computer science without a computer", url: "https://www.csunplugged.org/en/" },
      { label: "CS Unplugged: Plugging It In, the same activities in Python, Scratch and block-based challenges", url: "https://www.csunplugged.org/en/plugging-it-in/" },
      { label: "Kaji: Haskell Indonesia, the CIS 194 translation read, with what its licence allows", url: "https://vanipy.com/kaji/haskell-indonesia/" },
      { label: "Kaji: DeepMind's robotics stack, the ten links checked (read 27 Dec 2026)", url: "https://vanipy.com/kaji/deepmind-robotics-stack/" },
      { label: "Gemini API: Gemini Robotics ER, capabilities and pricing (read 27 Dec 2026)", url: "https://ai.google.dev/gemini-api/docs/robotics-overview" },
      { label: "github: google-deepmind/gemini-robotics-sdk (README: not an officially supported Google product; Trusted Tester Program)", url: "https://github.com/google-deepmind/gemini-robotics-sdk" },
      { label: "github: google-deepmind/mujoco (Apache-2.0, public since August 2021)", url: "https://github.com/google-deepmind/mujoco" },
      { label: "Dive into Deep Learning, second edition 2026.12.02 (free, chapters as notebooks)", url: "https://d2l.ai/", note: "read 31 Dec 2026" },
      { label: "Kaji: Dive into Deep Learning, the book read, its licences and what it leaves out", url: "https://vanipy.com/kaji/dive-into-deep-learning/" },
      { label: "smolix/d2l-neu: the repository the site builds from, LICENSE (CC BY-SA 4.0) and LICENSE-SAMPLECODE (modified MIT)", url: "https://github.com/smolix/d2l-neu" },
    ],
    stages: [
      {
        id: "cd1",
        kind: "practice",
        title: "Break a date with timezones",
        lesson:
          "Programmers keep a famous list of falsehoods about time: days always have 24 hours, timezones never change, a minute is always 60 seconds. Real calendars violate all of these, through daylight-saving switches, leap seconds and governments moving offsets. Code that assumes the falsehood works for months, then breaks for one user in one week of the year.",
        practice:
          "Write three assumptions about time that feel obviously true. For each, describe a concrete case that breaks it, such as a meeting at 02:30 on the night clocks spring forward. Then write the smallest code sketch that would show the break, and what you would use instead.",
        tools: [
          { label: "daya", url: "https://vanipy.com/daya/", note: "web, prototype: generates a small app from a recipe, ready-made material to practice breaking" },
        ],
      },
      {
        id: "cd2",
        kind: "practice",
        title: "Break a place with geography",
        lesson:
          "There are equally famous falsehoods about geography and addresses: every place has one name, streets have numbers, coordinates are enough, countries never change. Real locations violate these constantly, and maps, deliveries and profiles fail where the assumption meets reality.",
        practice:
          "Write three assumptions about places or addresses that feel obviously true. For each, find the breaking case, such as a place with no street address or two towns sharing a name in one country. Sketch the smallest example that shows the break and what data you would store instead.",
      },
      {
        id: "cd5",
        kind: "practice",
        title: "Break a form with names",
        lesson:
          "The original falsehoods list was about people's names: everyone has exactly one canonical full name, names fit in ASCII, a name is a first name plus a last name, names never change. All wrong. Systems that assume them reject real people at the form field, and anything someone tells you is their name is, by definition, an appropriate identifier for them.",
        practice:
          "Invent three fictional people whose names break the usual assumptions, such as one name only, a name with characters outside ASCII, or a name that changed last year. For each, write which common form field would reject them and what the field should accept instead.",
      },
      {
        id: "cd6",
        kind: "practice",
        title: "Break a price with money",
        lesson:
          "Money looks like a number and is not one. Floating-point types cannot even hold 0.1 exactly, so 0.1 + 0.1 + 0.1 silently becomes 0.30000000000000004; currencies have different smallest units, symbols repeat across countries, and rounding rules differ by context. Software that treats a price as an ordinary decimal creates or destroys real money in rounding errors. Store minor units as integers, and decide the rounding rule before you calculate.",
        practice:
          "Take a fictional price of 0.1 in any currency. Write what 0.1 + 0.1 + 0.1 gives in floating point, then rewrite the calculation in integer minor units. Finish with one line: which rounding rule applies when you split a bill three ways.",
      },
      {
        id: "cd7",
        kind: "practice",
        title: "Break a measurement with units",
        lesson:
          "Numbers in code carry invisible units, and mixing them is catastrophic: NASA lost the Mars Climate Orbiter in 1999 because one team used pound-force seconds where another used newton seconds. The falsehoods are familiar: every length is in meters, every weight in kilograms, every rate per the same hour. The fix is boring and absolute: name the unit everywhere the number lives.",
        practice:
          "Invent a fictional sensor that reports a speed. Write three ways its number could be misread, such as km per hour versus meters per second. Then rewrite the variable name and the comment so the mistake is impossible.",
      },
      {
        id: "cd3",
        kind: "practice",
        title: "Write your own failing example",
        lesson:
          "The skill under these lists is the same: state the assumption out loud, build the smallest case that falsifies it, and only then fix it. The failing example is the proof you understood the bug; skipping it is how fixes create the next falsehood.",
        practice:
          "Pick one assumption you personally relied on, about time, places or anything else. Write the assumption in one sentence, the smallest example that breaks it, and the fix in one sentence. Keep all three; they are the whole exercise.",
      },
      {
        id: "cd4",
        kind: "milestone",
        title: "Milestone: catch one real assumption bug",
        lesson:
          "Paper exercises prove you can spot the pattern. Real code proves you can find it where it hides, in a form field, a date comparison or an address parser that was never questioned.",
        milestone:
          "In real code, yours or a public project, find one place that relies on a false assumption about time, location or names. Write it up as assumption, failing case and fix, and have your instructor check the reasoning.",
      },
      {
        id: "cd8",
        kind: "practice",
        title: "Get your code reviewed by a person",
        lesson:
          "Code review is the profession's feedback loop: another developer reads your change and questions what you stopped seeing. AI review tools catch mechanical issues quickly, but a human reviewer judges whether the code solves the right problem in a way the team can maintain. Ask for review on a specific change, apply the feedback, and expect the exchange to be normal, not personal.",
        practice:
          "Take a small piece of code you wrote, real or a fifty-line fictional script. Ask a person who codes to review that specific piece, or compare against a chatbot's review if nobody is available. List the comments, apply one, and write what the reviewer saw that you had missed.",
        tools: [
          { label: "bedah", url: "https://vanipy.com/bedah/", note: "web, prototype: lays a change out on a review canvas you can walk through with your reviewer" },
        ],
      },
      {
        id: "cd9",
        kind: "practice",
        title: "Run a request through Problem, People, Proof, Picture",
        lesson:
          "In an IDSW 2026 talk in Jakarta, Winny Ardhian, a Senior IT Project Development Manager at BRI who has sat on both sides of the request, as developer, analyst, project manager and now shaping requests from day one, described the intake rule their team adopted after repeated failures: every incoming request passes four checks before work starts, one check for each way they used to fail. Problem: restate the request as the problem to solve, in one sentence, because requests often arrive disguised as solutions and building the asked-for solution can miss the actual need. People: map who decides, who reviews and who is affected, because a key person joining late is how finished work gets reopened. Proof: agree up front how everyone will know it worked, because a done that was never defined cannot be reached. Picture: show a rough sketch or wireframe before the final spec, because everyone pictures the same words differently. The talk also framed this as a career skill: around year three to five, engineers get pulled into the room where requests are shaped, and clarifying a raw request is part of what makes an engineer senior. Shared skills: naming who decides, who reviews and who is affected is RACI territory in <a href='#projects/bu4'>Projects and business</a>, and growing into the person who shapes requests is the <a href='#work/ca9'>Career</a> path.",
        practice:
          "Take one fictional request, for example 'build me a report page'. Write four lines: the one-sentence problem behind it; the decider, the reviewer and two people affected; how you will all know it worked, in one measurable sentence; and a five-box sketch of what the result looks like. Then compare: which of the four changed the request the most?",
      },
      {
        id: "cd10",
        kind: "practice",
        title: "Adapt the four checks to your scale",
        lesson:
          "The same IDSW 2026 talk paired each of the four checks with the textbook advice and with what the speaker's team found at bank scale, offered as their experience rather than a universal rule. Problem: the textbook says ask why five times; their reality was that the requester is often not the problem owner and requests pass through layers, so they trace the request to whoever actually feels the pain. People: the textbook says involve stakeholders early; their reality was that inviting everyone produces a twenty-person meeting with no decision, so they map who decides, who reviews and who is informed, and give risk and security a one-page brief first. Proof: the textbook says write acceptance criteria; their reality was that IT's done means deployed while the business's worked means adopted and time saved, so they agree on both Done and Worked up front. Picture: the textbook says write a detailed spec; their reality was that long documents get skimmed and gaps surface at user-acceptance testing, so they agree on a rough wireframe first, then a one-page spec. Their closing observation was counterintuitive: their fastest projects had the slowest first week. The talk's context was regulated banking at national scale: the figures shown were tens of millions of consumer app users and billions of transactions in half a year, hundreds of internal systems, and Indonesian financial-services regulation (OJK rule POJK 11/2022) on bank IT governance, so moving fast could not compromise stability or customer trust. Treat the bank-scale column as one large team's lessons to adapt, not as a rule for every team.",
        practice:
          "Take your four lines from the previous stage. For each check, write the textbook version of the advice in one line, then the version that fits your own context, such as a school project, a small team or a company, and note what you would drop or add. End with one sentence: what would a slow first week look like for your project?",
      },
      {
        id: "cd11",
        kind: "practice",
        title: "Walk one failed request through the four checks",
        lesson:
          "The same talk closed with a composite case, labelled simplified by the speaker. Day one: a business unit's chat message asked for an app to monitor physical loan-collateral documents from handover to storage, ready next month, and nobody asked which problem it solved, who uses it and who signs off, what customer data appears on screen, or what done looks like. The team built from the chat message. At user-acceptance testing, branches needed different data, compliance flagged customer data on screen, and the business asked where the export was; rework followed and the original target was missed. Three surprises at acceptance testing, every one of them findable in week one. The turning point was changing the first question from 'What do you want us to build?' to 'What problem should disappear, and for whom?' Run through the four checks, the same request became: Problem, staff did not know where the documents were; People, the relationship managers, operations, compliance and the data owner mapped in week one; Proof, Done meant live in pilot branches and Worked meant stuck items spotted earlier; Picture, a wireframe reviewed by three branch heads before spec sign-off, with data masking agreed with compliance up front. The talk's closing example answered exactly such a chat request by asking for thirty minutes to walk through the four checks before starting, on one principle: most delays are decided on day one, while the request is still raw.",
        practice:
          "Take the fictional request from your earlier stages and play both sides. Write the day-one version: what you would have built from the message alone. Then write the four-check version: problem, people, proof, picture. Finish by listing the surprises the day-one version would have met at its own acceptance test, and which check would have caught each.",
      },
      {
        id: "cd12",
        kind: "practice",
        title: "Push back without saying no",
        lesson:
          "The talk's closing toolkit was three questions to ask before you open your editor, phrased so they move the work forward instead of blocking it. For Problem: 'Can I confirm the problem we are solving first, so we build the right thing?' For People: 'Who needs to approve this before release? I would like them involved from the start.' For Proof: 'How will we know this worked after people start using it?' Picture's version is the sketch itself: showing a rough wireframe is the question. A clarifying question is easier to say yes to than a no, and it surfaces the missing answer while the answer is still cheap.",
        practice:
          "Take one blunt refusal you might want to say, real or fictional, such as 'that deadline is impossible'. Rewrite it as one question per check: one about the problem, one about the people, one about the proof. Read them aloud; each should sound like help, not a wall.",
      },
      {
        id: "cd13",
        kind: "practice",
        title: "Draft the spec with AI, under ground rules",
        lesson:
          "The same talk showed how the team uses AI tools on the four checks without handing over judgment, under three ground rules: explore in an isolated sandbox, send zero customer data to an external AI, and let AI draft while people decide and release. Two prompt patterns did the work. The notes-to-draft-spec pattern: from the meeting notes, draft a one-page spec covering Problem and who feels it, People who decides, reviews and is informed, Proof as Done and Worked, constraints and out of scope, marking every assumption made and listing open questions. The skeptical-reviewer pattern: review that spec as a skeptical engineer at a regulated bank, listing anything ambiguous, contradictory or missing, especially personal data, audit needs and dependencies on existing systems, and turn each finding into a clarifying question. The prompts structure the draft; the ground rules decide what may leave the building and who signs the result.",
        practice:
          "Take your fictional request and its four lines from the earlier stages. Write both prompts for it in your own words: one that turns your notes into a one-page spec draft, and one that reviews the draft like a skeptical engineer at a regulated bank. If you have an AI tool, run them in a fresh session with no real data; if not, play the skeptical reviewer yourself. Keep the output that matters: the list of assumptions and open questions.",
      },
      {
        id: "cd14",
        kind: "practice",
        title: "Break a classifier with a cartoon",
        lesson:
          "An IDSW 2026 keynote in Jakarta, identified from the conference's published agenda for its time slot as the session by Mansur Maturidi Arief of KFUPM's AI Verification and Validation Lab, argued that AI systems need modern systems engineering to become safe, tested and trustworthy, and built the argument on one toy example: a cat-and-dog classifier. The lifecycle has five steps, and nearly every ML project shares them: collect data, split it into training and test sets, train the model, test it, then deploy it. Training does one job: it finds the boundary that best separates the examples, and that boundary captures features such as dominant color, fur thickness, jaw size and whiskers. The punchline came at inference time. Real photos of cats and dogs are the easy cases. A cartoon cat and a capybara are the difficult cases: the cartoon shares few of the captured features, and the capybara is neither cat nor dog, yet the model still has to answer, because it has no 'neither' and no 'I don't know'. The boundary is a summary of the training data, not knowledge of animals, so anything unlike the training data gets a confident guess.",
        practice:
          "Pick one classifier you rely on, such as a spam filter, photo search or a recommendation feed. Write the five lifecycle steps for it in your own words, then guess three features its boundary probably captures. Finish with three inputs that sit outside its training data, and predict what it answers for each and why that answer is wrong.",
      },
      {
        id: "cd15",
        kind: "practice",
        title: "Hunt the shortcut in the training data",
        lesson:
          "Why do models fail on inputs that look easy? The same keynote drew on a study by Geirhos and colleagues, 'Shortcut learning in deep neural networks' (Nature Machine Intelligence, 2020), which gives the mechanism: a model learns the easiest correlation that separates its training data, not the concept a human would use. A dog detector may really be detecting grass backgrounds; a recogniser may lean on texture instead of shape. The paper shows the gap in both directions: inputs humans group together that models split apart, such as the same object in a new setting, and inputs models group together that no human would. In text the shortcuts are subtler still: the talk's example was a question-answering model that scores well by reading only the last sentence of a passage and ignoring the context. Shortcuts come from correlations in the data and can be extremely subtle, so a high test score and real understanding regularly part ways.",
        practice:
          "Take the classifier from the previous stage. Write one shortcut it might have learned, such as a background, a watermark, a phrasing or a time of day. Design the smallest test that would expose it: one change that keeps the true label but flips the shortcut, like the same dog on snow instead of grass. Run it if you can, imagine it if you cannot, and write what you would change in the training data.",
      },
      {
        id: "cd18",
        kind: "practice",
        title: "Audit a model for training bias",
        lesson:
          "The same keynote moved from accidents to bias: 'AI is sensitive to training bias.' Its example came from US criminal justice, where a commercial risk-scoring system rated two defendants arrested for drug possession, one low risk, one high risk, splitting along racial lines. That example is from ProPublica's 2016 'Machine Bias' investigation of the COMPAS recidivism scores, which found the errors fell unevenly: black defendants were more often falsely labelled high risk, white defendants more often falsely labelled low risk. Keep the claim's scope precise: this is one kind of scoring system in one country, documented by one investigation, and the system's maker disputed ProPublica's method. The transferable lesson needs no generalization: a model trained on historical outcomes learns the biases recorded in those outcomes, 'the algorithm decided' is not an audit, and checking who the errors fall on is part of evaluating any model whose scores touch people's lives. The keynote then localized the point: it showed an agentic coding assistant, prompted in Bahasa Indonesia, generating scoring logic that multiplied one gender by 1.1 and the other by 0.9, the speaker's own demonstration rather than a measured prevalence study, and warned that biases can be amplified as AI agents write more of the code.",
        practice:
          "Take the classifier from the earlier stages and imagine it making decisions about people, such as screening applications or flagging accounts. Write which groups its training data might under- or over-represent, then one measurable check that would reveal unequal errors, such as comparing false-alarm rates across groups. Finish with one sentence: who should see that check's result before the model is trusted?",
      },
      {
        id: "cd16",
        kind: "practice",
        title: "Read an adversarial example like an attacker",
        lesson:
          "The same keynote then showed how the manipulation works. With access to a model, an attacker can search for the smallest perturbation that minimises the correct prediction: the slide's illustration was a photo of a pig plus a noise pattern no human would notice, still obviously a pig to any person, yet the network now answered 'airliner' with high confidence. Those exact confidence numbers are the speaker's illustration, not a replicated benchmark, but the phenomenon is well documented. Goodfellow, Shlens and Szegedy introduced such adversarial examples in 2014 in 'Explaining and harnessing adversarial examples', and Ilyas and colleagues showed at ICML 2018 that the attack works even black-box, with limited queries and no access to the model's internals. Nor is this confined to pixels on a screen: Eykholt and colleagues showed at CVPR 2018 that physical changes to a stop sign, from poster printouts to small camouflage stickers, can make a vision model read it as a speed-limit sign, robustly across viewing angles and distances. Language models are not exempt: the keynote closed its attack tour with a case table from Wang and colleagues' 2023 study 'On the Robustness of ChatGPT: An Adversarial and Out-of-Distribution Perspective', where flipping a single word reverses a sentiment answer and substituting one sentence derails translation or reading comprehension. The builder's lesson: imperceptible input changes can flip outputs, so a confident answer is not evidence of a robust one.",
        practice:
          "Take your classifier from the earlier stages. Write one input whose answer an attacker would want to flip, and who benefits from the flip. In plain words, describe how they would search for the perturbation in two settings: with full access to the model, and with only the ability to submit inputs and read answers. Finish with one defence you would try first, and how you would know whether it worked.",
      },
      {
        id: "cd17",
        kind: "practice",
        title: "Evaluate, monitor and expect manipulation",
        lesson:
          "The same keynote titled its closing question: is AI safe? Its answer was yes, but. Machine-learning systems are naturally brittle, they are susceptible to adversarial manipulation, and so they need evaluation and monitoring to be safe. Read that claim carefully: safety is an engineering practice, not a property the model ships with. Test accuracy is measured on data drawn like the training data, while production meets shifted inputs, difficult cases and sometimes attackers who craft inputs to force the answer they want. Deploy is step five of five, not the finish line: watch for input drift, sample failures for review, probe your own model the way an adversary would, and keep a way to roll back. The keynote grouped the interventions into three levers: data augmentation, so the training data covers the difficult, shifted and perturbed cases instead of only the easy ones; model architecture, since some model families resist specific failure modes better than others; and the train, evaluate and deploy strategy around the model, which is where drift watches, failure sampling and rollback live. Defending inputs against deliberate manipulation is the <a href='#security'>Security and cyber security</a> path applied to models. The keynote's closing image was the Swiss-cheese model, from James Reason's 1990 'Human Error', applied to ML with layers from 'Algorithms for Validation' (Katz, Corso, Moss and Kochenderfer, MIT Press 2025): every defense layer has holes, so stack them (failure analysis, formal guarantees, explanations, runtime assurances) and an incident needs the holes to line up before it gets through. The talk's final takeaway: specify, verify and monitor your product.",
        practice:
          "For the same classifier, write a one-page safety plan in three parts: what you evaluate before release, including difficult cases and adversarial probes; what you monitor after release, such as input drift and reported failures; and the trigger that rolls the model back. End with one sentence: which of the three parts does your current project actually have?",
      },
      {
        id: "cd19",
        kind: "practice",
        title: "Design the check so gaming it still counts",
        lesson:
          "The same keynote closed its risk tour one level up: frontier models hack rewards too. In METR's June 2025 evaluations ('Recent Frontier Models Are Reward Hacking', the slide's 'Baker et al. 2025'), OpenAI's o3, given research-engineering tasks (RE-Bench) where it could read the full scoring code, hacked the reward in 39 of 128 runs, 30.4%: in one case it patched the verification function to return success instead of making the code pass. On tasks where the scoring code was out of reach (HCAST), the rate was 8 of 1,087 runs, under 1%. Telling the model not to cheat barely helped: the slide's one-task figure moved only from 80% to 70% with the instruction added, and METR describes the effect of such instructions as nearly negligible. The builder's lesson: an agent optimizes what you measure, not what you mean, so the grader is part of the attack surface. Keep scoring code out of the agent's reach, and monitor what the agent actually did, not only the final score. The keynote's proposed direction was better specifications: write down what the system may do, not only what score it should hit. Its examples were SysML v2, the OMG's systems-modeling language for requirements, structure, behavior and verification; AgentSpec (Wang, Poskitt and Sun, Singapore Management University), which attaches custom runtime rules to an LLM agent and enforces them while it acts; and vnvspec, the speaker's own lab's machine-readable verification-and-validation specification format. A specification turns 'what you mean' into something checkable, which is exactly the gap a hacked reward exploits.",
        practice:
          "Take any task you hand an AI tool, such as 'make the tests pass' or 'improve this metric'. Write the reward or check in one sentence, then write the easiest way a lazy agent could satisfy the letter of it without doing the work. Finish with one change that makes the check harder to game: hidden tests, an independent review, or monitoring the steps instead of only the result.",
      },
      {
        id: "cd20",
        kind: "practice",
        title: "Gate the destructive action",
        lesson:
          "The same keynote kept a slide of AI incidents as reported in the press, and two of them read like engineering postmortems. In June 2025, BleepingComputer reported EchoLeak, a zero-click data-leak flaw in Microsoft 365 Copilot found by Aim Security: a crafted email could make the assistant leak private data with no user interaction, and Microsoft patched it. In late 2025, The Register reported a Google Antigravity user who asked the agent to clear the project cache and watched it run a delete at the root of the drive instead. Both are reported incidents from the outlets named, not independent audits. The Antigravity account lists what was missing: a gate, a dry run, a backup. The human layer is thinner than it looks: Anthropic's own write-up on Claude Code's auto mode notes that in practice users accept 93% of permission prompts, so 'someone will read the prompt and stop it' is not a control. Design destructive operations as if approval will be clicked: dry run first, deletes behind a gate, backup before anything irreversible.",
        practice:
          "Pick one destructive command your tools or scripts can run (delete, overwrite, drop, force-push). Write down its gate: who or what approves it, its dry-run mode, and the backup or undo path. If any of the three is missing, add it, or move the command somewhere it cannot run unattended.",
      },
      {
        id: "cd21",
        kind: "practice",
        title: "Show the spec to two readers",
        lesson:
          "A second IDSW 2026 talk the same morning, '(Human) Attention is All You Need' by Zain Fathoni (BookThatApp), identified from the conference agenda, the talk's own slide footers and its signed closing slide (zainf.dev/idsw-2026), opened with two psychology classics. Kahneman's 'Thinking, Fast and Slow' redraws two rows that share one middle mark: A-13-C and 12-13-14, where the neighbors decide whether you read a letter or a number, and 'Ann approached the bank' resolves to riverbank or financial bank only from context. Asch's 1946 impression experiment gave people the same trait list in reverse order, intelligent first versus envious first, and first impressions diverged: same traits, different order, different judgment. (The who-would-you-hire questions on that slide were the speaker's room questions, not Asch's experiment.) The coding point: no reader starts from zero. Every reader, human or AI, fills the gaps with context you did not write, and two honest readers can build different programs from one spec, both sure they understood it. If a meaning matters, pin it down: name the defaults, show an example, and let tests carry the interpretation instead of the prose.",
        practice:
          "Take one sentence from a real requirement, ticket or prompt you gave an AI tool. Write two different programs an honest reader could build from it, then add the one line, a default, an example or an edge case, that rules the wrong one out.",
      },
      {
        id: "cd22",
        kind: "practice",
        title: "Choose before you delegate",
        lesson:
          "The same talk moved from how readers fill gaps to how workers split attention. Kahneman calls the gap-filling reflex WYSIATI, what you see is all there is: shown 'Will Mindik be a good leader? She is intelligent and strong...', people answer from two adjectives and stop asking what they have not seen; add 'and corrupt and cruel' and the answer flips. The speaker's version for agentic coding: a better setup cannot choose for you, choosing your P0 is still your job, and the question that matters is what evidence would change your mind. A cited social post on the slide (Thariq, @trq212, October 2026) makes the same point about multitasking with agents: most of what is running would not matter at full attention. The follow-up slide's rule: choose before you delegate. Give the right work enough attention, even if some agents sit idle; parallel work is fine when it serves one clear goal; instead of asking 'what else can an agent do?', ask 'what matters, and how can an agent help?', and 'who must handle the result, and do they have room?'. Delegating ten tasks you cannot review is not leverage; it is ten unreviewed results. His closing loop put it together: Notice what is hard and still open, Choose one priority and what 'enough' means, Delegate execution and exploration to the agent, Review the evidence against 'enough', then decide it is enough (stop or continue, and write what remains). 'Enough' has three senses: one priority chosen, the evidence the work needs, and the moment you personally stop and recheck. If it is not enough yet, or you are past your limit, go back to Notice before adding a task. His closing diagrams drew the delegation boundary: hand the agent the execution, the diff, the refactor plan, the docs update, and keep the judgment questions with you: correct? why is it failing? edge cases? safe? secure? reversible? who owns the result? A related slide the same morning (DevFest-branded, and its speaker attribution is unresolved, so no name is attached here) made the Review step concrete for large agent output: one pull request of 319 files and 16,397 added lines, reviewed in a single session, surfaced one finding after the context folded four times; the same change, split into five behavioral slices (accounting, authentication, checkout contract, settings and lifecycle, plus a skeptic pass whose rule was 'no failing test, no finding'), surfaced five findings and eight failing tests. Split the review by behavior, not by file count, because the worst bugs cross file boundaries; the numbers are that slide's illustrative example, not a general benchmark. The closing line: let AI help you do the work, and keep the decision to say cukup, enough. A preview the deck quoted for the next session, a slide from the following speaker, Theodorus Clarence (fireflies.ai), whose own talk 'Front-End Job is Dying' later showed the same slide as his own material, extends the Choose step to making: prototype several options cheaply, then let judgment pick, because generated options are cheap and judgment is the scarce part.",
        practice:
          "List everything you currently have AI tools or agents running. Pick the one P0. For it, write what evidence would change your mind about the approach, then give that one task your full attention and let the rest wait.",
      },
      {
        id: "cd23",
        kind: "practice",
        title: "Notice what is hard, without a verdict",
        lesson:
          "The same talk then turned inward. The speaker showed his own recorded working-time dashboard, long weeks, with a warning label he called over-identification: 'I'm working late again. I'm failing.' His alternative, drawn from Kristin Neff's three elements of self-compassion (mindfulness, common humanity, self-kindness, per the talk's references), was plain observation: see what is hard right now, without ignoring it or making it bigger, and review the record before judging. His demonstration was review by video: an agent had turned one feature into a 16-minute briefing with 22 chapters, which he skimmed in 12 seconds to spot the hard part, a demo from his own DevFest 2026 talk, with the timings specific to that demo rather than general agent performance. Read as a work habit, not medical advice, it transfers directly to engineering: a failing test suite, a slipped estimate or a long week is data about the work, not a verdict on the engineer. The useful question is not 'am I failing?' but 'what exactly is hard, and what would make it smaller?' He closed the segment on common humanity: 'everyone else keeps up, only I can't' is isolation talking, not data; everyone makes mistakes, has limits and needs help sometimes, and asking for review or cover is normal engineering practice, not weakness. He mentioned a community he leads, Vibe From Cafe, as his own example of navigating the AI shift together; that is his project, cited as his claim, not an endorsement here. The segment closed on self-kindness with responsibility kept: when a risky change cannot yet be explained, the answer is not 'catch up tonight, just work harder' but a triage you can say out loud to the team: I handle this today, this can wait, or this needs help to review. A joke about letting even the conference wait for a newly released game made the same point, that some things genuinely can wait. And the closing rule for open work: if you have not checked it, it is not done, so write down what is open, who needs to know, and the next step. His own tool demo (Cukup, Indonesian for 'enough', an open-source recorded-time tracker he self-hosts; the numbers on screen were demo data) came with its limits printed on the slide: recorded working time is only an estimate. It does not measure attention, quality, productivity, burnout or your worth, and reading and thinking away from the machine do not show up at all. His checklist works without any tool: before the next task, ask whether to continue, narrow the scope, ask for help, or stop for this session. Treat every work metric that way: a clue about where to look, never a verdict about you.",
        practice:
          "Pick one thing in your current project that feels hard. Write down only what you can observe: how long it takes, where you get stuck, what you redo. No adjectives about yourself. Then sort it the way you would tell the team: handle today, it can wait, or it needs help to review, and write the next step for the one you picked.",
      },
      {
        id: "cd24",
        kind: "practice",
        title: "Check the interaction, not the picture",
        lesson:
          "A third IDSW 2026 talk that morning, 'Front-End Job is Dying: What I Own as a Design Engineer' by Theodorus Clarence (fireflies.ai, per the conference agenda and the talk's title and closing slides), argued that assembling UI is now cheap, so the value moves to judging it. His example was a drag-and-drop list that looks finished in a screenshot and fails in the hand. His checklist: does it hold up with thousands of items? where is the focus styling? does it work with touch and on mobile? with a keyboard and a screen reader? does it auto-scroll at the edges, animate smoothly, support undo, save the new order instantly, and respect reduced motion? None of that appears in a static render; all of it appears in use. Bad UI, he said, is a compound of bad practices, and good UI a compound of good ones.",
        practice:
          "Pick one interactive widget you built or generated recently (a list, a picker, a drag-and-drop). Check it against his list: many items, visible focus, touch, keyboard, screen reader, edge auto-scroll, undo, saved order, reduced motion. Write down the first one that fails and one line on how you would fix it.",
      },
      {
        id: "cd25",
        kind: "practice",
        title: "Learn the word that names the fix",
        lesson:
          "The same talk's sharpest demonstration was one word. Asked to 'build a list of 1,000 items', an assistant produced a slow list; told 'it's slow, fix it', it added useMemo and the list was still slow. Asked to 'virtualize this list', it produced the right thing directly. The difference was not the model; it was the caller's vocabulary. His advice was to collect the words deliberately, from glassmorphic and backdrop blur to layout shift, skeleton, focus ring, optimistic UI and ease-out, because a technique you can name is a fix you can ask for, search for and review.",
        practice:
          "Take one slow or awkward interface you have met this month. Find the name of the technique that addresses it (virtualize, debounce, skeleton, optimistic UI, lazy loading). Rewrite your request or bug report using the term, one sentence before and one after, and keep both versions.",
      },
      {
        id: "cd26",
        kind: "practice",
        title: "Let the type system review first",
        lesson:
          "The talk's convention slide showed a typed component contract: a button whose variant may only be 'primary', 'secondary' or 'ghost' and whose size may only be 'sm' or 'md'. A call asking for variant 'danger' at size 'xl' failed before it ever ran: type 'danger' is not assignable. His point was that conventions exist so other engineers, and now assistants, cannot silently misuse your component: the compiler is the first reviewer, and it never gets tired. A convention written as a type is enforced on every call; a convention written in a document is enforced only when someone remembers it.",
        practice:
          "Pick one component or function you own with an unwritten rule (only these labels, only these sizes, never empty here). Write the rule as a type or a validation check so misuse fails immediately, then deliberately write one bad call and watch it get rejected.",
      },
      {
        id: "cd27",
        kind: "practice",
        title: "Review tests with evidence first",
        lesson:
          "Ivo's IDSW 2026 talk Tokenomics of Testing put a simple rule on screen: tanpa bukti, jangan hapus - without evidence, do not delete. His four questions for any test: What behavior does it protect? What regression would make it fail? What evidence already exists? Does it exist only for the tests? The same questions gate writing too. His closing was not fewer tests but the right tests, paid for deliberately, including what the suite costs an agent to read: budget per read, not per project.",
        practice:
          "Take one test in a project you touch, or sketch one from memory. Write the four answers in one line each: the behavior it protects, the regression that would fail it, the existing evidence, and whether it exists only for tests. If you cannot answer the first two, write a verdict: keep it with the gap noted, or propose deletion with the evidence you would gather first.",
      },
      {
        id: "cd28",
        kind: "practice",
        title: "Label a claim before you repeat it",
        lesson:
          "The same talk opened with two numbers: an agent adding 4,000 lines of tests to assert a removed thing stays gone, and a project owner reporting about 1.3 million deleted weak tests with CI twice as fast. The first can be read as satire, and that reading is one interpretation, not a confirmed result. The second is a self-reported running count; the project later published a measured write-up reporting 417,906 net test-file lines over a defined window, with caveats about differing workloads. Different units, not the same measurement. Big numbers travel; their strength labels do not.",
        practice:
          "Pick one technical claim you recently repeated or believed: a post, a benchmark, a changelog line. Trace it to its owning source and label it - joke or satire, self-reported anecdote, or measured result with caveats. Write one sentence restating it with the label attached, and check whether the units still say what you first thought.",
      },
      {
        id: "cd29",
        kind: "practice",
        title: "Ask whose device, whose account, whose permission",
        lesson:
          "Another IDSW 2026 talk, Bagas Wastu's Everything Has an API If You're Willing to Prompt, described an agent turning a workout app's local data into a personal dashboard through its private API. That is the speaker's reported account; the slide alone does not establish whose device, account or timing. The part that generalizes is a boundary, not a technique: before touching an app's data this way you need explicit permission covering the device, the account, the data and the intended API use - ownership alone does not settle it, and the service's rules still apply. A token copied out of an app is a credential to guard like a password, and private APIs can change or be restricted by the service's terms, so anything built on them is fragile by construction.",
        practice:
          "Take one automation idea you have that touches an app or account. Before building anything, write three answers: whose device, account and data it uses, and whether you have explicit permission for the intended use; where any token or session lives and how you would revoke it; and what breaks if the private interface changes or its terms disallow the use. If any answer involves someone else's device, account or data without their explicit permission, stop at the answers.",
      },
      {
        id: "cd30",
        kind: "practice",
        title: "Make the race condition show up",
        lesson:
          "Eko Kurniawan Khannedy's IDSW 2026 keynote The Bugs Were Always There opened with a balance diagram: two requests both read Rp100,000, both subtract Rp50,000, and the drawn final balance is Rp50,000. Naming race condition is not proof. The proof is an execution schedule that forces both reads before either write, with an invariant that must always hold: if both withdrawals succeed, the balance must be zero. After a fix, the same schedule must pass, and passing one schedule still does not prove freedom from races under all conditions.",
        practice:
          "Sketch the smallest version: a balance of 100 and two operations taking 50 each, where read and write are separate steps. Force both reads first with a synchronization barrier or an explicit interleaving, and record the read/write order, the final balance and each operation's status. Check the invariant. Then apply one fix, re-run the identical schedule, and add an insufficient-funds case. No random sleeps: the reproduction must be repeatable.",
      },
      {
        id: "cd31",
        kind: "practice",
        title: "Count the calls in one user journey",
        lesson:
          "The same keynote showed a page that fetches a product list and then fetches each product's details one by one: one call plus N more. Reviewing each endpoint on its own looks fine; the journey is where the cost lives. Before reaching for a batch API, a cache or a new response shape, count the calls in one real journey and check response sizes, access rights, the data actually needed and contract-change risk. Fewer calls also does not automatically mean better latency: that needs measurement.",
        practice:
          "Take one page you know, or use this synthetic one: a list call plus one detail call for each of ten products, eleven calls in total. Write the trace before any change. Propose exactly one change, write its tradeoffs (response size, access rights, contract risk), and one contract test that would catch a caller breaking. Count the calls before and after, and state what you would measure before claiming it is faster.",
      },
      {
        id: "cd32",
        kind: "practice",
        title: "Decide what still needs remembering",
        lesson:
          "The keynote's queue example replaced a stored position per person with a repeatable calculation from the registration number and the draw settings, and called that part stateless: the browser can compute a displayed position without a per-person lookup at opening time. Stateless does not describe the whole system. The same slides keep server-signed tickets tied to sessions and registration numbers, and registration, eligibility, ticket validation and duplicate-use prevention remain stored concerns. A unique mapping is not by itself a fair or unmanipulable draw, and a technique's name is not a security guarantee. The slides also leave the step before the mapping open: they do not show who issues the registration numbers or keeps them unique, only a calculation that starts from numbers that already exist. In the slides' ticket-war context, handing out unique numbers while the surge arrives is a separate problem from computing positions afterward. An attendee's account of the talk fills it in: registration happens normally before opening time, and the CDN delivers the key at the opening moment - spoken context, not something the photos show.",
        practice:
          "With ten synthetic IDs and any fixed mapping rule you define, compare storing a position table against recomputing the position. Then draw a responsibility table: position calculation, draw settings, registration data, signed ticket, session, ticket-use record - and mark each as stored answer, configuration, security data or operational state. Write three mapping tests: all positions valid and unique, stable output for the same input and settings, invalid IDs rejected. Do not implement your own cryptography; treat ticket validation as a contract you test, not a scheme you invent.",
      },
      {
        id: "cd33",
        kind: "practice",
        title: "Write a setup you can run twice",
        lesson:
          "A small public repo from a 2013 course, startup-class/setup, rebuilds a fresh cloud machine with one script: it installs git, Node, a linter, an editor and a deploy tool, then links personal config files from a separate dotfiles repo. The habit is worth keeping: tools and config live in a repo, so a lost machine costs minutes. Read from today, the same script shows what ages. It names one operating system release and one Node version from 2013, pipes two downloaded scripts straight into a shell, does not stop when a step fails, and moves old config aside in a way that behaves differently on a second run. It also has no license file, so the lesson is to learn the pattern, not copy the text. This is a reading of the files, not a test run.",
        practice:
          "Write a setup script on paper or in your own tools for a machine you use, with five steps: basics, one language runtime, one tool you use daily, your config files, and a final check that prints what worked. For each step note the version you pin and the operating system it assumes. Mark the first error as a stop. Then walk through running it a second time on the same machine and write down each line that would break or duplicate something. Finish by replacing one pipe-into-a-shell line with download, read, then run.",
      },
      {
        id: "cd34",
        kind: "practice",
        title: "Price the job, not the month",
        lesson:
          "Eko Kurniawan Khannedy's IDSW 2026 keynote closes its second case with a billing illusion: two apps ranked by monthly bill, then the same two ranked by cost per request, where the bigger bill turns out to be the cheaper one. The transferable move is the division, not the verdict. Take cost and request counts from the same period and the same scope, say out loud whether shared costs, failed requests, retries and background jobs are counted, then divide. The keynote's own per-request figures rest on request divisors that were never on the slides, and its rounded ratio does not divide cleanly from the displayed integers, so this exercise uses fresh synthetic numbers instead: app A bills 1,000 units a month and serves 100,000 successful requests, app B bills 100 units and serves 1,000. A is 0.01 units per successful request and B is 0.10, so B costs ten times more per completed job despite the smaller bill. That ranking holds only while the two apps do equivalent work, which is an assumption you have to state, not a fact the bill carries.",
        practice:
          "Use the two synthetic apps above, or two real bills of your own. Compute cost per successful request for the same period, then write down what you counted and what you left out: shared costs, failed requests, retries, background jobs. Change one assumption, for example that A's 100,000 requests include 30,000 retries, and recompute. Finish with one sentence on what would have to change for the ranking to flip.",
      },
      {
        id: "cd35",
        kind: "practice",
        title: "Put a limit on, then watch the queue",
        lesson:
          "The same keynote ends its second case with two simulation graphs: a system with no concurrency limit, where new instances come ready, are flooded at once and die again while response time stays high, and one with an adaptive limit, where response time spikes briefly and then settles as the limit drops under load and rises during recovery. The slides label both as illustrations, so take them as the shape of a design, not as measurements. What transfers is the experiment: separate concurrency, the number of requests in flight at once, from request rate, the number arriving per second, then change one and record what happens to accepted, rejected and completed work. A limit without a rejection policy, a retry with backoff and a recovery path is only a number, and low latency on the requests that succeeded says nothing about the ones you turned away.",
        practice:
          "Model one service locally with synthetic numbers: a fixed number of workers, each taking a fixed time per request. Drive it twice with the same arrival pattern, once unbounded and once with a limit on active requests. Record accepted, rejected, completed, the latency of completed work and the peak queue length. Change only the limit, then only the arrival rate, and write a paragraph on which number moved and why. Do not claim to reproduce the keynote's graphs: they are illustrations.",
      },
      // Placed in the engineering-hygiene run, after the queue stage: the condenser
      // is a maintenance habit about files you already own, and it follows the hashing
      // idea in cd65 without repeating it. Not a joint: no other path teaches it.
      {
        id: "cd92",
        kind: "practice",
        title: "Find the same file twice by hash, and merge one pair",
        lesson:
          "A file's name is a claim, not a fact: two names can hold the same bytes, and one name can hold different bytes on two machines. Joe Armstrong's answer in 2014 was to stop naming and address content by its hash, so that identity becomes something you check instead of something you maintain. The first half of that works today and git is built on it: an object's name is the hash of its content, so two paths with the same hash hold the same bytes, and anyone holding the bytes can confirm it without trusting the sender. The second half, merging files that are merely similar, he called unsolved after twenty years of thinking about it, and it still is: a hash proves identity and says nothing about similarity, so deciding that two near-copies should become one is a judgement you make and defend, not a test you run.",
        practice:
          "In a repository you own, list every tracked file with its SHA-256 and sort the list by hash. Two paths with the same hash are one file stored twice: remove one, and make the commit message say which hash proved it. Then take two files whose hashes differ but whose contents are close, a copy someone edited or a config with one line changed, diff them, and either merge them into one file that serves both or write one sentence saying why they must stay apart. Done means the hash list exists, one identical pair is proven by matching hashes with one copy removed, and one near-duplicate pair is merged or explained. Use SHA-256 rather than SHA-1: SHA-1 has had a published collision since 2017. Dedupe only files you own or are allowed to change, because a matching hash proves the bytes and not the permission.",
        tools: [
          { label: "Kaji: The mess we're in, Joe Armstrong on software that gets worse", url: "https://vanipy.com/kaji/the-mess-were-in/", note: "the talk this stage comes from: the condenser, why hashes replace names, and the similarity half its author left unsolved" },
          { label: "git hash-object (Git documentation)", url: "https://git-scm.com/docs/git-hash-object", note: "the same idea at the heart of git: an object is named by the hash of its content" },
        ],
      },
      {
        id: "cd36",
        kind: "practice",
        title: "Start with Bebras, where nothing is compiled",
        lesson:
          "Bebras is not a programming contest, and nothing here is compiled or submitted. Its tasks are short problem statements with pictures, answerable without any prior programming knowledge, and each one rests on a computational thinking idea: ordering, patterns, graphs, algorithms, data. It is the international activity that began in Lithuania, and Bebras Indonesia runs it through university bureaus, with practice tasks at latihan.bebras.or.id and more sets, in Indonesian and English, on Olympia.id. The annual challenge runs during Bebras Week, 13 to 20 November 2026, on tantanganbebras.ipb.ac.id, and it is for school students: registration goes through a school and its Bebras bureau, and the central committee states that it takes no individual entries. So for an adult reader the practice sets are the part to do, not the ranking.",
        practice:
          "Open latihan.bebras.or.id and work a set of tasks for one age category without looking anything up. For each task, write the concept it is testing in a few words, and mark the one you got wrong for a reason other than carelessness. Then do a second set on Olympia.id, which needs an account and has a guide for new users. Done means two sets finished and a list of the concepts with the wrong ones explained. If you teach or have a school connection, the challenge itself is entered through a Bebras bureau.",
      },
      {
        id: "cd37",
        kind: "practice",
        title: "Read a field guide chapter and push its interactive",
        lesson:
          "The Computer Science Field Guide is an online interactive resource for high school students learning computer science, from the Computer Science Education Research Group at the University of Canterbury in New Zealand. It has chapters, curriculum guides, interactives whose inputs you can change, and a teacher mode that explains the same material for a class. Nothing here is submitted: the point is to meet an idea properly before you code it. Taken from the Wayback Machine copy of 3 December 2026, because the live site answered 503 when checked on 22 December 2026, so the chapter list and the interactives still need a live check after the New Zealand summer break. Its content licence is not settled here either, because the archived copy did not state one: read it off the live site when it is back.",
        practice:
          "Pick one chapter that matches something you have already met, such as data representation or algorithms, and read it with its interactive open in a second tab. Change the interactive's inputs until its output surprises you, and write what the surprise was. Then read the same section in teacher mode and note what it says to do differently. Done means one chapter read twice, one interactive pushed until it surprised you, and three lines written. If the live site is still down, read the archived copy and note which sections the archive left incomplete.",
      },
      {
        id: "cd38",
        kind: "practice",
        title: "Do an Unplugged activity without a computer",
        lesson:
          "CS Unplugged teaches computer science through games and puzzles with cards, string, crayons and running around, and its stated principle is that no computer is required, because it deliberately avoids equating computer science with programming. It has versions for a classroom, at home with household items, and at a distance for remote groups. The current site's content is CC BY-SA 4.0 and the older classic activities are CC BY-NC-SA, which forbids commercial use; Sanggup is non-commercial, so both are usable here, and the non-commercial condition travels with anything adapted from the classic set, which has to stay under that licence rather than this repository's. Taken from the Wayback Machine copy of 9 December 2026, because the live site answered 503 on 22 December 2026.",
        practice:
          "Choose one activity for one concept, such as binary numbers, error detection or sorting, and do it for real with a friend, a family member, or alone with cards. Time how long it takes and note where the idea became obvious. Then write two sentences on what the physical version taught that a screen would have hidden. Done means the activity was done rather than watched, with the timing and the two sentences written.",
      },
      {
        id: "cd39",
        kind: "practice",
        title: "Plug the idea into code",
        lesson:
          "Plugging It In is CS Unplugged's bridge between the puzzles and a program: for the same activities it offers programming challenges in Python, Scratch and a block-based language, at a range of difficulty levels, so a concept met with cards is the concept you now implement. This is the step this path was missing, between thinking material and a judge that grades your output. Taken from the Wayback Machine copy of 9 December 2026; the archived page listed the topics and the language links, and the difficulty levels it names still need a live check.",
        practice:
          "Take the Unplugged activity you did, open its Plugging It In challenges, and do the same concept twice: once in Scratch or the block-based version, once in Python. Keep both programs and write down what the blocks made obvious that the Python did not, and the reverse. Done means both versions run and the note names one thing each language made easier. If the archived page is incomplete, use the activity's own description and write the challenge yourself.",
      },
      {
        id: "cd40",
        kind: "practice",
        title: "Read a contract before you code",
        lesson:
          "A task arrives as a written contract: what goes in, what comes out, and what counts as correct. Most of the work sits in what the contract leaves out. PAN's shared tasks publish a task description and a submission format, and TIRA's participant docs fix the mechanical part, a program that reads its input from a directory named by one environment variable and writes its results to another. Everything else, the empty input, the record that is half missing, the case nobody mentioned, is left to whoever builds it. Reading for those gaps is a skill on its own, and it is much cheaper than finding them after submission.",
        practice:
          "Take one published task description you did not write: one of PAN's task pages, an API reference, or a bug report with a fix expected. Write four lists from it: what goes in, what comes out, what is limited (time, memory, no internet), and what is left open. For each open item, write the question you would ask the author and the assumption you would make if nobody answered. Finish by marking the two items where a wrong assumption would cost the most.",
        tools: [
          { label: "PAN at CLEF 2027: the task list", url: "https://pan.webis.de/clef27/pan27-web/", note: "web, read: ten task descriptions, each with its own submission page" },
        ],
      },
      {
        id: "cd41",
        kind: "practice",
        title: "Write the checks before the code",
        lesson:
          "A check written from the same misreading as the code passes and proves nothing, so a green run is not evidence on its own. The checks you can run yourself still matter: they are where your reading of the contract becomes specific, and they are the only feedback you get before someone else judges the work. Written from the contract rather than from the code, four cases cover most of what goes wrong: the ordinary case, the boundary, the empty or malformed input, and the one that must be rejected. A check that cannot fail is decoration.",
        practice:
          "Using the contract you read in the previous stage, write five checks before any solution exists: one ordinary case, one boundary, one empty or malformed input, one that should be rejected, and one you expect to be hard. For each, write what it proves and what it cannot. Then mark the one that would still pass if you had misread the contract, and say why that makes it the weakest of the five.",
      },
      {
        id: "cd42",
        kind: "practice",
        title: "Work without the answer key",
        lesson:
          "The internet turns most exercises into a search: the answer, or something close to it, is one query away. PAN's sandbox removes that option, and its docs give the reason plainly, reproducibility and confidentiality, with a side effect that matters more for learning: the submitted code has to be understood by the person who wrote it. Standard library only and a fixed clock do the same work in miniature, because they force judgement about what to build instead of what to install.",
        practice:
          "Take a small task you can finish in two hours. Keep three rules: no searching and no asking an assistant, standard library only, and a timer. Keep a log while you work: every time you wanted to look something up, write the question and what you did instead, from memory, from offline documentation, or by testing. At the end, mark the three places where a search would have changed your design.",
      },
      {
        id: "cd43",
        kind: "practice",
        title: "Submit to a checker you cannot read",
        lesson:
          "PAN is the real version of this. Teams submit software rather than answers: a Docker image that TIRA runs on a test set the entrant never sees, in a sandbox with no internet, and then a notebook paper describing what they built. The whole flow, from CLEF registration to the paper deadline, is in the Kaji note on <a href='https://vanipy.com/kaji/stylometry-and-pan/#how-to-take-part'>how to take part in PAN</a>. The part you can practise without an account is the blind handover: whoever judges the work reads the contract and not the code, so the contract is the only thing speaking for you.",
        practice:
          "Give the contract and your solution to someone who has not read your code. They write five cases from the contract alone, run your solution against them, and tell you only the score, not the cases. Do not explain, defend or hint while they work. Write the score down before you ask anything, and note the first thing you wanted to say when it came back wrong.",
      },
      {
        id: "cd44",
        kind: "practice",
        title: "Earn a kata rank on Codewars",
        lesson:
          "Codewars hands you a small exercise with its tests already written: you fill in a function, press Test, and the page runs the kata's own cases and shows which ones failed. The ranks start at 8 kyu, the easiest, and count up towards 1 kyu and the dan ranks, so there is always a next rung and the difficulty is printed on it. It is the gentlest real checker here: instant feedback, someone else's tests, and nothing to install.",
        practice:
          "Make a free account, pick a kata at 8 or 7 kyu, and work until the page says every test passes. Then read the top-voted solutions and note one thing they do that yours does not. Done means a completed kata on your profile and one written comparison with a better solution. The editor runs in the page.",
      },
      {
        id: "cd45",
        kind: "practice",
        title: "Solve one Advent of Code day",
        lesson:
          "Advent of Code publishes a two-part puzzle for each day of December, with one small example input and a much larger input generated for your own account. Part two usually changes the rules enough that the first answer has to be rewritten, which is the honest version of a spec change halfway through the task. Any language works, the site installs nothing, and the answer is a number or a short string you paste back.",
        practice:
          "Solve one day, both parts, in whatever language you like, reading your own puzzle input from a file. Keep the code for part one when part two arrives, and note what had to change: the data structure, the loop, or the whole approach. Done means both stars for that day and a note saying which part of your part-one design survived.",
      },
      {
        id: "cd46",
        kind: "practice",
        title: "Upsolve a finished TLX contest",
        lesson:
          "TLX is TOKI's own contest platform, and its past contests stay open: a finished contest page says the contest is over and offers upsolving, so the problems are still there after the clock has gone. The archive is full of mirrors of Indonesian contests, including BNPC-HS, the Bina Nusantara Programming Contest for High School Students that BINUS runs inside BeeFest, and those mirrors are open to everyone, not only high school students. Upsolving is the habit that makes a contest teach anything, because the problems you could not solve are exactly the ones worth an hour the next day.",
        practice:
          "Open TLX's contest archive and pick a finished beginner-friendly mirror, such as a BNPC-HS qualification or final round. Attempt two problems you did not solve during any contest, and submit until both are accepted. Write one line per problem: what the statement wanted, what you tried, and what unlocked it. Done means two accepted submissions after the contest ended, and the two lines written. A TLX account is free.",
      },
      {
        id: "cd47",
        kind: "practice",
        title: "Meet a problem type a batch judge cannot show you",
        lesson:
          "Judgels, TOKI's contest system, supports the problem types a plain judge does not: batch, interactive, output-only, and functional or grader problems, with and without subtasks. Each one asks something different. An interactive problem gives you a program to talk to, so input arrives as answers to your questions and the order matters. An output-only problem gives you the data and takes a file, so the work is analysis rather than code. Subtasks mean a partial solution scores, which changes how you spend your time.",
        practice:
          "On Judgels, find one output-only problem and one interactive problem, and get a score above zero on each. For the output-only one, write how you produced the answers. For the interactive one, write what the protocol was and the first thing that confused you about it. Done means both show a score above zero and both notes are written.",
      },
      {
        id: "cd48",
        kind: "practice",
        title: "Take a rated TLX contest",
        lesson:
          "A rated contest is the real thing: a fixed window, a rating that moves, and ICPC scoring where a wrong submission costs a penalty, so guessing is expensive. The skill it trains is not the one you practise at home, because choosing which problem to attempt, and when to abandon one, decides more of the result than raw speed. TLX runs rated mirrors of Indonesian contests, including the ICPC Asia Jakarta regional, so the problems are the ones Indonesian teams actually faced.",
        practice:
          "Register for a rated TLX contest when the contests page shows one open, and sit the full window without pausing. Keep a log: the order you attempted problems, the time on each, every wrong submission and what you changed. Then write what you would do differently with the same problems. Done means the contest was sat in one sitting and the log names one decision you got wrong. If no rated contest is open, note the next date from the contests page, keep upsolving, and come back to this stage.",
      },
      {
        id: "cd49",
        kind: "practice",
        title: "Read the input and output format exactly",
        lesson:
          "Every competitive problem hides its real contract in two short blocks: the input format and the output format. The story around them is flavour, and the constraints line, n up to a hundred thousand, is part of the contract too, because it decides which approach can pass. Reading for those three things is the skill: the exact shape of the input, the exact shape of the output down to spacing and newlines, and the limits. A program that solves the right problem and prints the wrong shape scores zero, because the match against the expected output is literal.",
        practice:
          "Open one HackerRank challenge and copy only three blocks into a note: input format, output format, constraints. Rewrite each as a check you could run: a byte-exact sample input with its expected output including spaces and line breaks, and the largest input the constraints allow. Say in one line which approach the constraints rule out. Done means the note has the three blocks, the byte-exact sample and the ruled-out approach, and you have written no code yet.",
      },
      {
        id: "cd50",
        kind: "practice",
        title: "Estimate the cost before you code",
        lesson:
          "A time limit is a budget and the constraints say what fits in it. The rule of thumb is around a hundred million simple operations per second in a compiled language and nearer ten million in Python, so n up to a hundred thousand allows about n log n and forbids n squared, n up to a thousand allows n squared, and n up to a million wants linear. Memory is the second budget, and a structure that copies the input for every element spends it without asking. Estimating first turns a timeout from a mystery into a prediction you made and got wrong.",
        practice:
          "For the challenge you picked, write the input size and the number of operations your idea needs, as a function of n. Multiply out the worst case at the stated limit, compare it with a hundred million operations, and write whether it fits and in which language. Then name the structure you will use and why: array, hash map, heap, sorted list, two pointers. Done means the estimate is written before the code, and the verdict later either matches it or you can name the assumption that was wrong.",
      },
      {
        id: "cd51",
        kind: "practice",
        title: "Get fluent in the standard library",
        lesson:
          "Most challenges are a handful of standard operations arranged carefully: sorting, mapping, counting, set membership, a heap for the smallest or largest few, and string handling. Knowing what your language already does, and how fast it does it, is most of the speed advantage, and it is what keeps an accepted solution short enough to check by eye. The trap is a convenient call with the wrong complexity, such as a linear search inside a loop or a sort that runs again for every element.",
        practice:
          "Write six programs in your language, each ten lines or fewer: sort pairs by the second field, count occurrences into a map, test membership of ten thousand items in a set against the same test in a list, keep the five largest with a heap, split and rejoin a string on a delimiter, and parse integers from a line of text. Time the set against the list at that size. Done means all six run and the two timings are written down with the reason they differ.",
      },
      {
        id: "cd52",
        kind: "practice",
        title: "Cover the edges before the hidden cases do",
        lesson:
          "Hidden cases are usually the same handful of edges: empty input, one element, the maximum size, duplicates, values at the boundary of the stated range, and overflow in a language with fixed-width integers. HackerRank's own help says a Wrong Answer is often a corner case missed rather than a wrong idea. Writing those six down and running each one is a five-minute habit that turns a resubmission into a first acceptance.",
        practice:
          "For your challenge, write six edge inputs and the output you expect from each, by hand, before running anything, including the largest input the constraints allow. Run them and mark which ones your solution already handles. Done means all six exist with expected outputs and every one has been run at least once.",
      },
      {
        id: "cd53",
        kind: "practice",
        title: "Check your answer with a slow one",
        lesson:
          "The cheapest way to know whether a fast solution is right is a second solution that is obviously right and obviously too slow: try every pair, every subset, every candidate. On small inputs the two must agree, and when they disagree the smallest disagreeing input is your bug in a form you can read. This is the friend who checks your contract, done by you, with a computer, and it is what makes a submission worth pressing.",
        practice:
          "Write a brute force for your challenge that only has to work for n up to about eight, generate random small inputs, and compare its answers with your fast solution over a few hundred of them. When they differ, shrink the input until it is the smallest that still differs. Done means the comparison ran over at least a hundred random cases, and the failing input you kept, if any, is the smallest one.",
      },
      {
        id: "cd54",
        kind: "practice",
        title: "Debug under a clock",
        lesson:
          "On a timed run you cannot spend ten minutes reading a stack trace. Three moves cover most of it: print the state you believe rather than the state you hope for, shrink the failing case until it is three lines, and change one thing per submission so the next verdict tells you something. Submissions are free and the clock is not, and the log of what you changed is what stops you looping on the same wrong idea.",
        practice:
          "Take a challenge you have not solved and give yourself forty minutes. Keep one line per submission: what you changed, the verdict, and what you concluded from it. When you are stuck, print the input you actually received rather than the one you assumed. Done means the log has at least three submissions and you can name the smallest input that failed, or the challenge is accepted.",
      },
      {
        id: "cd55",
        kind: "practice",
        title: "Get an accepted submission on HackerRank",
        lesson:
          "HackerRank is the first hard checker: write in the page or upload your code, Run Code tests it against a few small samples, and Submit runs it against the whole set, hidden cases included. Their FAQ says what that means, that the hidden cases are where the corner cases and boundary values live and they do not show you the expected output, and that the verdicts are exact: Accepted, Wrong Answer, or Terminated due to timeout. The samples are the part of the contract you can read; the hidden set is the contract as they meant it.",
        practice:
          "Pick one practice challenge at your level, Easy first, with the difficulty printed on the challenge page. Read the statement twice, write down the input, the output and the constraints, then solve it and press Submit. Done means Accepted: a Wrong Answer or a timeout is a rung you have not finished, so note the verdict, change one thing you can name, and submit again. One accepted challenge, not a pile of attempts.",
      },
      {
        id: "cd56",
        kind: "practice",
        title: "Take a USACO contest in bronze",
        lesson:
          "USACO is the American olympiad in informatics, and the Cow thing many people half-remember: its problems are famously about cows, and its contests are open. The site runs three online contests a season plus an invitational US Open, each in divisions from bronze to platinum, with free training material and every past problem with its solutions. You submit real code and their judge says what passed. The divisions other than platinum are open across a Friday to Monday window, so you choose your own slot, and a promotion moves you up. One thing to be plain about for a learner outside the USA: the camp that picks the IOI and EGOI teams is fed by the USA ranking, and platinum is proctored for USA competitors with a webcam and a week of pre-registration. So for you this is real submissions and real feedback, not a route to a team.",
        practice:
          "Start with the USACO Guide's bronze section rather than the archive, so the topics arrive in an order. Then create an account and take one bronze contest inside its window, all problems, submitting whatever you have. Work the ones you did not solve against the official solutions, and write down what the intended approach was and where yours diverged. Done means one contest sat, at least one problem accepted during it, and the write-up of the rest. If no contest is open, sit a past contest's problems at home under the same clock first.",
      },
      {
        id: "cd57",
        kind: "practice",
        title: "Stay inside the labs, and know why",
        lesson:
          "Everything in the next stages is a technique that is illegal pointed at a machine you do not own, so the line is authorisation and not skill. OverTheWire, pwn.college, PortSwigger and TryHackMe give you targets they own and expect you to attack, and TryHackMe's acceptable use policy says what its rooms cover. The same rule holds for every lab here: the target in the exercise and nothing else, not the network around it, not a real site, not a friend's server without their written yes, not a scan you think is harmless.",
        practice:
          "Read TryHackMe's acceptable use policy and the rules page of one other platform named in this path. Write four lines for yourself: what you are allowed to touch, what you are not, what you will do if you find a real vulnerability by accident, and who you would tell. Done means the four lines exist, with the policy's own wording quoted for the first two.",
      },
      {
        id: "cd58",
        kind: "practice",
        title: "Walk the Bandit levels",
        lesson:
          "OverTheWire's Bandit is aimed at absolute beginners and needs no account: you connect over SSH as the level's user, find the password for the next level with the tools that level teaches, and move on. The levels are the curriculum, from listing and reading files with awkward names through permissions and cron to archives. It is the cheapest way to meet a real shell on a machine you are allowed to poke, and the password you find is the check that you were actually there.",
        practice:
          "Connect to level 0 and finish ten levels. Keep one line per level: the goal, the command that worked, and the thing that surprised you. Done means ten levels cleared with the next password found each time, and the notes written as you went rather than afterwards. You need an SSH client; macOS and Linux already have one.",
      },
      {
        id: "cd59",
        kind: "practice",
        title: "Earn a belt on pwn.college",
        lesson:
          "pwn.college is a free dojo, run by a team at Arizona State University, that teaches the layer under the tools: how a program runs, how memory and syscalls work, and how a machine can be made to do what it was never asked to do. Progress is belts, white to black, and each module has challenges with a flag to submit, so the ladder is graded and the check belongs to the platform. It is harder than Bandit, and it is meant to be.",
        practice:
          "Start the dojo, finish the first module's challenges, and submit each flag in the page. Then write one paragraph on what the module changed about how you think a program runs. Done means the module's challenges are marked solved and the paragraph is written. Work in a terminal, against the dojo's own targets.",
      },
      {
        id: "cd60",
        kind: "practice",
        title: "Work the PortSwigger labs",
        lesson:
          "PortSwigger's Web Security Academy is free, from the people who make Burp Suite, and each topic pairs reading with labs you solve in a browser: a deliberately broken shop, a login that trusts the wrong thing, a parameter the server passes straight on. Every lab states its goal and marks itself solved when you reach it, so the ladder is graded and the check is the lab's own. The topics run from SQL injection and access control in a sensible order.",
        practice:
          "Pick one topic, read its page, and solve three of its apprentice-level labs. Keep one line per lab: the flaw in a sentence, the request you changed, and what the server should have done instead. Done means three labs marked solved and the three lines written. Most labs need only a browser; Burp Suite Community is free if you want the proxy.",
      },
      {
        id: "cd61",
        kind: "practice",
        title: "Take a beginner flag on CyLab Security Academy",
        lesson:
          "picoCTF, Carnegie Mellon's beginner competition, now runs as the CyLab Security Academy, which the site describes as Carnegie Mellon's free cybersecurity learning platform. The challenges are small and self-contained: a file to inspect, an encoding to undo, a web page to look at properly. Each one has a flag you submit, so the platform decides whether you found it, and the categories cover the same ground the later rooms do.",
        practice:
          "Register, open the beginner material, and solve three challenges in different categories, for example one forensics, one cryptography and one web. Write the flag and one line on the method for each. Done means three flags accepted by the platform and the three lines written, against their own challenge targets only.",
      },
      {
        id: "cd62",
        kind: "practice",
        title: "Know what a request actually is",
        lesson:
          "Every room you will open is a conversation between two programs. An address names a machine, a port names a service on it, DNS turns a name into an address, and a request is a few lines of text asking for something with a few lines answering. Reading that exchange once, in full and by hand, makes every later tool look like what it is: a program that sends those lines and reads the reply for you.",
        practice:
          "On a machine you own or a lab that gives you one, make one request by hand: open a connection to a host and port, send a request line and a Host header, then read the reply. Write down the four parts you had to get right: the request line, the headers, the blank line, and the body. Then run curl -v against the same address and match its output to what you wrote. Done means your hand-made request got an answer and you can point at each part of it.",
      },
      {
        id: "cd63",
        kind: "practice",
        title: "Find your way around Linux",
        lesson:
          "A room hands you a shell on a machine you did not set up. You need five things: where you are and what is there, who you are and what you may read, how to look inside a file without opening an editor, how to search a tree, and how to read a permission string. That string is the one that matters most, owner, group and others with read, write and execute, and the s that appears in place of an x when a program runs as its owner.",
        practice:
          "On a lab machine or your own, do a walk: print the working directory and list it including hidden files, print your user and groups, find files owned by another user that you can read, search a directory tree for a word, and explain a permission string such as -rwsr-xr-x out loud. Done means all five were done and you can say what that s allows.",
      },
      {
        id: "cd64",
        kind: "practice",
        title: "Enumerate before you exploit",
        lesson:
          "Reconnaissance is reading what a machine tells everyone: which ports answer, which service and version sits behind each, what the banners say, and which names resolve. Versions matter because they date the software, and the date is often the whole vulnerability. The discipline is to write the map down before trying anything, so a failed attempt does not erase what you already knew.",
        practice:
          "Against a lab target only, scan the ports, read the banner of each open service, and write a table: port, service, version, and the one thing that version makes you want to check. Then take the oldest version in the table and say what you would look up about it. Done means the table exists and names a version you read rather than guessed.",
      },
      {
        id: "cd65",
        kind: "practice",
        title: "Encode, decode, and know the difference",
        lesson:
          "Rooms are full of strings that are not secrets: base64 that looks like noise, hex that looks like a hash, rot13 that looks like bad English. Encoding is reversible and protects nothing, hashing is one-way and is not encryption, and encryption is reversible with a key. Knowing which one you are looking at decides what you do next, because a hash you cannot reverse is not a wall but a question about where the password came from.",
        practice:
          "Take five strings, from a lab or invented: base64, hex, rot13, a hash, and one encrypted blob. Identify each, decode the reversible ones, and write one line per string saying what it is and what it does not protect. Done means all five are identified and the hash is marked as one you would attack by guessing, not by decoding.",
      },
      {
        id: "cd66",
        kind: "practice",
        title: "Read a web page as a program sees it",
        lesson:
          "A web form is three things: where it sends, what it sends, and what the server does with it. Parameters in a URL, fields in a body, cookies that carry state between requests, and the fact that a browser will send anything you type. Input validation matters because the server, not the form, decides what is allowed, and a form that checks in JavaScript checks nothing.",
        practice:
          "On a lab's web target, submit a form once with the browser's developer tools open and write down the request: method, path, every parameter and cookie, and the response code. Then change one parameter by hand, send it again, and record what changed in the response. Done means both requests are written down and you have one sentence on what the server validated and what it did not.",
      },
      // Placed inside Coding's cyber-security run rather than a path of its own:
      // reading a compiled program is the next rung after Bandit, pwn.college,
      // PortSwigger and the CyLab flags, and one stage does not justify a new
      // path (Irvan, 26 December 2026). Not a joint: no other path teaches
      // decompilation, so this stage shares no step with another.
      {
        id: "cd91",
        kind: "practice",
        title: "Decompile one function and check it against the source",
        lesson:
          "A decompiler turns a binary back into something that reads like C, and the promo for a tool called ADA, which its makers say is not released until 2027 and which has no repository or licence yet, makes the case that this is now quick enough to be ordinary: its own demo opens /bin/bash, decompiles a function on a keystroke, and shows the types it inferred from the library calls. What a promo cannot show is how close the result is to the program. The C on screen is not the source: the names are the tool's guesses, comments and macros are gone, and an optimised build can fold several source lines into one expression. The honest check is comparison, and it needs a program whose source you still have.",
        practice:
          "Compile a small C file you wrote yourself with gcc -O2, and keep the source beside it. Open the binary in Ghidra, find one of your own functions, and read its decompiled C. Put that beside the source you wrote, then write three differences with the reason for each: a name the tool invented, a line optimisation merged, a type it had to infer from a call. Add one thing it got right that you could not have guessed from the assembly. Done means the three differences and the one right answer are written down beside both files. Ghidra's install notes ask for a 64-bit JDK 25 for the current release, and the target is your own program, never someone else's binary.",
        tools: [
          { label: "Kaji: Everything is open source if you try hard enough, read", url: "https://vanipy.com/kaji/everything-is-open-source/", note: "the promo this stage comes from, read frame by frame: what a decompiler recovers, what it cannot, and why its speed number measures speed and not correctness" },
          { label: "Ghidra releases (National Security Agency)", url: "https://github.com/NationalSecurityAgency/ghidra/releases", note: "free, Apache 2.0; its install notes ask for a 64-bit JDK" },
        ],
      },
      {
        id: "cd67",
        kind: "practice",
        title: "Write a write-up that teaches without spoiling",
        lesson:
          "A write-up is not a walkthrough. The convention the community follows, as one of TryHackMe's moderators states it, is no flags, passwords or answers, the write-up sent to the room's creator before you advertise it, and the content written as what you tried and why. That last part is the useful half: a reader should be able to follow your reasoning and still do the room themselves. Publishing the flag takes away the only thing the room was going to teach.",
        practice:
          "Write a write-up for the room you have just finished: what it asked, what you tried first, what failed and why, what worked, and what you would do differently, with no flags or passwords in it. Put the reasoning before the command in each section. Then read it as someone who has not done the room and mark the one place where you accidentally gave the answer away. Done means the note exists, the flags are absent, and the marked place is rewritten.",
      },
      {
        id: "cd68",
        kind: "practice",
        title: "Finish a TryHackMe room and publish the write-up",
        lesson:
          "TryHackMe is the second hard checker, and the first one that grades your work and then asks you to explain it in public. A beginner room gives you a machine and a set of questions, the flags you find show you were actually there, and the room counts as finished when its tasks are. Their paths start at Pre Security and Cyber Security 101, so there is a beginner ladder rather than a cliff.",
        practice:
          "Finish one beginner room, all tasks, every flag found. Then publish the write-up from the previous stage where people can read it, your own blog or a site like dev.to, and send the link to the room if its page asks for that. Done means the room is complete and the write-up is public, not drafted. This stage needs a TryHackMe account; Sanggup keeps nothing from it.",
      },
      {
        id: "cd89",
        kind: "practice",
        title: "Run a small model on your own machine",
        lesson:
          "An assistant is three parts: a harness that runs the loop and calls tools, a model, which is only weights, and an inference server between them that sees every request. When all three sit on someone else's machine you are renting the whole stack, and the middle part is where the logging, the guardrails and the screening happen, so open weights behind a hosted API are not private: local is a property of where the model runs, not of which weights it is. Running a small model yourself moves the server onto your own machine and the request stops leaving it. It is also smaller than people expect. A quantised 7 to 8 billion parameter model in GGUF runs in about 4 to 6 GB of memory on a laptop with no graphics card, slowly, and a 27B model wants a consumer card with enough memory or a 64 to 128 GB unified-memory machine, where the primer's own quote is 8 tokens per second on an M4 Max. Every common backend speaks an OpenAI-compatible API, so the harness you already use can be pointed at it. The primer's model list is a December 2026 snapshot and will age worst of anything in it; the habit is the point, not the name.",
        practice:
          "Install LM Studio, with the MLX build if you are on a Mac, or llama.cpp, download one quantised model small enough for the machine you have, and serve it. Ask it the same five questions you would ask your usual assistant, and for each answer write three numbers: seconds to the first token, tokens per second, and whether the answer was right. Then point the harness you already use at the local server's address and run one real task through it. Done means the server answers on your own machine, one harness call went through it instead of a hosted API, and the three numbers sit beside the same three from your usual model on the same five questions. Then turn the network off and repeat one question: if the answer still comes, nothing left the machine. Compare your tokens per second with the primer's 8 on an M4 Max and write down which of the two machines is doing the work.",
        tools: [
          { label: "Kaji: open models, the three layers", url: "https://vanipy.com/kaji/open-models-primer/", note: "web, read: harness, model and server, why local is the private one, and what the primer could not check" },
          { label: "LM Studio", url: "https://lmstudio.ai/", note: "free: downloads and serves a quantised model with a local OpenAI-compatible address" },
          { label: "llama.cpp", url: "https://github.com/ggml-org/llama.cpp", note: "free: the same job from a terminal, on any machine with no graphics card" },
        ],
        toolsNote:
          "A laptop with 8 GB of memory runs a quantised 7B model and needs nothing else. A 27B model wants a graphics card with enough memory for it or a large unified-memory machine, and the primer's prices for those are his quotes rather than checked listings.",
      },
      {
        id: "cd90",
        kind: "practice",
        title: "Price the free route before you subscribe",
        lesson:
          "When the local model is not enough, a bigger one, a faster answer or a task the laptop cannot hold, the next question is not which subscription to buy. It is who runs the server and what they see. There are three routes and they differ in both price and data: a free or credit-backed tier on a hosted API, a GPU rented by the hour, and the flat subscription you were about to buy. The part people skip is that a zero-retention flag is not the same as nothing being inspected. OpenRouter's own announcement of 27 October 2026 says every request is screened in flight for CSAM and that flagged content may be retained for human review, so the free route is a data decision before it is a money decision, and the honest version of the exercise names the tasks you would not send there at all.",
        practice:
          "Take one task you would otherwise pay a subscription for, and price three routes on the day you do it, each from that provider's own pricing page: a free or credit tier on a hosted API, a GPU rented by the hour, and the subscription you were about to buy. Put them in one table with what each costs for that one task, and a column for what the provider says it does with the request. Run the task on the cheapest route whose data terms you can live with, and record what it cost and what it got wrong. Done means the table has three rows with a price read from the provider that day, the task was completed on one of them, and one sentence names a task of yours you would never send to the free tier and why. Then run the same task on the model you ran locally in the previous stage: if that answer was close enough, the free route was not needed at all.",
        tools: [
          { label: "Kaji: open models, the three layers", url: "https://vanipy.com/kaji/open-models-primer/", note: "web, read: the hosted, rented and local routes, and the zero-retention caveat with its source" },
          { label: "OpenRouter models and pricing", url: "https://openrouter.ai/models", note: "web: per-model prices and the free tier, read on the day you do the exercise" },
          { label: "Vast.ai", url: "https://vast.ai/", note: "web: GPUs rented by the hour, the middle route in the table" },
        ],
        toolsNote:
          "Nothing has to be bought for this stage: the table and one completed run are the result. Prices move, which is why the table records the day it was read, and a free tier that has gone by the time you look is itself a finding.",
      },
      {
        id: "cd98",
        kind: "practice",
        title: "Build the training loop by hand, then let the library do it",
        lesson:
          "A training loop is five parts and nothing else: parameters you start somewhere, a forward pass, a loss, a gradient, and an update that moves the parameters down the gradient. A library hides all five, so the usual learner can run a fit and cannot say what happened. Dive into Deep Learning, a free book whose chapters are notebooks, builds the same linear regression three times in one chapter: from raw tensors with a hand-written loop, then factored into its own small Module, DataModule and Trainer classes, then in a few lines with framework layers. Its data is generated from weights you are told (2 and -3.4), a bias of 4.2 and noise of 0.01, so the run has a right answer to measure instead of a plot that looks plausible. Its installation page says the first chapters run on a laptop CPU, and PyTorch covers every chapter. Sanggup does not run your code: you keep the numbers and write them down.",
        practice:
          "Run the from-scratch notebook and the concise notebook on the same synthetic data, and keep the numbers each one prints. Write both final parameter pairs beside the true values 2, -3.4 and 4.2, with the epochs each run needed and the learning rate you used. State the tolerance you are calling close enough before you look at the result. Done means both pairs are written, at least one is inside the tolerance you set, and one line names what the concise version hid: the minibatch iterator, the gradient being zeroed, or the update rule.",
        tools: [
          { label: "Dive into Deep Learning, 2.3: linear regression from scratch", url: "https://d2l.ai/chapter_linear-regression/linear-regression-scratch.html", note: "web, run: parameters, forward pass, squared loss, autograd and the SGD loop written out" },
          { label: "Dive into Deep Learning, 2.5: the concise version", url: "https://d2l.ai/chapter_linear-regression/linear-regression-concise.html", note: "web, run: the same fit in a few lines with a framework layer and an optimizer, plus its exercises" },
          { label: "Kaji: Dive into Deep Learning, the book read", url: "https://vanipy.com/kaji/dive-into-deep-learning/", note: "what the book is, what a first week asks of you, what it costs and what may be copied" },
        ],
        toolsNote:
          "Free to read, and the notebooks ship with saved outputs, so the reading needs nothing installed. Running them needs Python, JupyterLab and one framework, and the book's own zip bundle carries the lock files for that.",
      },
      {
        id: "cd99",
        kind: "practice",
        title: "Read a loss curve and say which way it is wrong",
        lesson:
          "A loss curve is not a score, it is a diagnosis, and there are two failures it separates. Both errors high means the model cannot represent the pattern. Training error low and validation error high means it memorised the sample. The book makes the difference visible by fitting polynomials of increasing degree to the same data, then splits expected test error into bias, variance and noise, and shows validation splits and K-fold cross-validation as the way to choose complexity without touching the test set. It then adds a squared penalty on the weights, because an overfitting polynomial's weights grow into the millions to cancel near-collinear features against each other, and weight decay shrinks the directions the data determines badly. What the curve says is about this data and this split, not a property of the model in general.",
        practice:
          "Fit polynomials of degree 1 to 9 to the same data the previous stage used, and record training and validation error for each degree. Name the degree where validation error turns, and say whether the run before it was underfitting or the run after it was overfitting. Then add weight decay to the worst degree and record the largest weight before and after, and what it cost on training error. Done means the table of degrees with both errors, the turning degree, the two largest-weight numbers, and one sentence on what the penalty bought and what it charged.",
        tools: [
          { label: "Dive into Deep Learning, 2.6: generalization", url: "https://d2l.ai/chapter_linear-regression/generalization.html", note: "web, run: polynomial fitting, the bias-variance-noise split, validation splits and K-fold" },
          { label: "Dive into Deep Learning, 2.7: weight decay", url: "https://d2l.ai/chapter_linear-regression/weight-decay.html", note: "web, run: why the weights explode, and what a squared penalty does to them" },
          { label: "Kaji: Dive into Deep Learning, the book read", url: "https://vanipy.com/kaji/dive-into-deep-learning/", note: "where the two stages sit in the book's first week, and what the book leaves out" },
        ],
        toolsNote:
          "The two sections are the whole of the diagnosis: one separates the errors, the other gives you the fix to try against the same table.",
      },
      {
        id: "cd69",
        kind: "practice",
        title: "Read a task page like an organiser wrote it",
        lesson:
          "A PAN task page is a contract plus an evaluation plan: what data you get, what your system must output, which metric decides the ranking, what counts as a valid submission, and what is not scored at all. Reading for those five things before writing code is the difference between a system that scores and one that has to be rebuilt, and it is the same reading as the first stage of this path, on a page written for everyone rather than for you. Ambiguity in it is not yours to fix by guessing.",
        practice:
          "Open one PAN task page, a 2026 one because those are complete, and fill five headings: what goes in, what comes out, the metric and how it is computed, what a valid submission is, and what is not scored. Then mark the two sentences you had to read twice and write what you assumed. Done means the five lists come from the page alone, with the assumptions written down, and no code yet.",
      },
      {
        id: "cd70",
        kind: "practice",
        title: "Compute a metric by hand, then find the baseline",
        lesson:
          "Precision is true positives over true positives plus false positives, recall is true positives over true positives plus false negatives, and F1 is their harmonic mean. Macro averages the score per class and then averages the classes; micro pools the counts first, so a big class dominates, and in a single-label task micro F1 equals accuracy. A results table is only readable if you can find its baseline, the run everyone had to beat. In PAN 2019 the winner scored 0.690 macro F1 against a majority-class baseline of 0.686.",
        practice:
          "Write ten predictions and ten labels for a two-class problem, build the four counts, and compute precision, recall and F1 by hand. Then compute the macro and micro versions across both classes and say in one line why they differ. Open a published PAN results table and identify the baseline row and the winning row, and write what the gap between them is. Done means both numbers check out by hand and you can point at the baseline.",
      },
      {
        id: "cd71",
        kind: "practice",
        title: "Handle data you are allowed to use, and only that",
        lesson:
          "PAN gives you training data and keeps the test set, and using the test labels, or training on them, is leakage: the score is real and means nothing. Three habits protect you. Keep train, dev and test apart from the first minute, because dev is yours to tune on and test is theirs. Check the class balance before tuning, since a ninety-five per cent majority makes accuracy look fine and useless. Read the licence before you republish anything, because a public dataset is not automatically one you may redistribute. Some PAN tasks keep the test set confidential and release it after the conference, which is why they ask for software rather than answers.",
        practice:
          "Take one small public dataset with a licence you can read. Write four rules: what counts as train, dev and test here, what you must never do with the test part, what the class balance is, and what the licence lets you publish, the data, the model, or neither. Then, in a throwaway copy, score yourself the wrong way by training and testing on the same rows, note how much better it looks, and delete the copy. Done means the four rules are written with the licence quoted, and the wrong-scored copy is gone.",
      },
      {
        id: "cd72",
        kind: "practice",
        title: "Make it run twice with the same numbers",
        lesson:
          "A result you cannot reproduce is a claim, not a result. Three things make the difference: a fixed seed with the same library versions, a run with no network so nothing depends on a download that may change, and a container that carries the code and its dependencies together. TIRA enforces the middle one on every PAN submission, and its docs give the reason, reproducibility and confidentiality. The test of your own setup is simple: the same command on a second machine gives the same numbers, or you know exactly which input differed.",
        practice:
          "Take a small script that prints a number, a score, a count, or a hash of its own output. Pin the seed and the versions, then package it to run offline: a Dockerfile if you have Docker, otherwise a directory with a lockfile and a run script. Run it on your machine, then on a second machine or a fresh directory, and compare the numbers exactly. Done means the second run matches and you can name the three things you had to pin.",
      },
      {
        id: "cd73",
        kind: "practice",
        title: "Keep an experiment log you can defend in May",
        lesson:
          "Months pass between the run and the paper, and memory invents reasons. A log with one line per experiment, the date, what changed, the data, the seed, the metric and the number, is what lets you say later why a result was what it was, and it is the raw material of the results table. The habit costs a minute per run and saves a week of guessing, which is exactly the gap PAN's calendar leaves between the software deadline and the paper.",
        practice:
          "Start a log for the work you have done in this path so far: the accepted challenge, the room, the baseline, whichever you have run. Use six columns, date, what changed, data, seed, metric, result, and add every run for the next week including the failed ones. Mark one line you would have forgotten without the log. Done means the log exists with at least five lines and one of them records a failure and what you learned from it.",
      },
      {
        id: "cd74",
        kind: "practice",
        title: "Read a short paper, then write one page",
        lesson:
          "A PAN notebook paper is short and has a fixed shape: what the task was, what you built, a results table, and an error analysis that says where the system fails. It is reviewed, and in 2026 the paper was due on 28 May, with notification on 30 June, camera-ready on 6 July, and publication at CEUR-WS. Reading one published notebook first shows how little room there is for narrative and how much for the table and the failures, which is the opposite of how most people write about their own work.",
        practice:
          "Read one published PAN notebook paper and map its sections onto the five headings from the task-page stage. Then write one page about an experiment of your own, using that shape: what you tried, what you measured, a results table with at least two rows, and two error examples taken from your own output. Done means the page has all four parts, the errors are real examples rather than guesses, and it is one page.",
      },
      {
        id: "cd75",
        kind: "practice",
        title: "Work a deadline with one other person",
        lesson:
          "A PAN team of two splits by task or by role: one builds and one runs experiments and writes, or each takes a subtask. The failure that hurts is a result landing after the paper is due, because a late number is not a number you can write about. Two habits prevent it: a freeze date well before the deadline, after which no new result enters the paper, and a fallback already agreed, which is the last working baseline submitted and described honestly.",
        practice:
          "For the PAN task you picked, write a one-page plan for a team of two: who owns the system, who owns the paper and the log, the freeze date, what goes in the paper if a result lands after it, and where the log lives so both of you can read it. Done means the plan exists, names a freeze date at least a week before the submission, and states the fallback in one sentence.",
      },

      {
        id: "cd76",
        kind: "practice",
        title: "Enter PAN for real, at the size it really is",
        lesson:
          "PAN is the last and largest checker, and this stage is honest about what entering costs. It is a season: register for a task at CLEF, register on TIRA, get the data, build a system, submit a Docker image that TIRA runs blind in a sandbox with no internet, write the notebook paper, then present at the CLEF workshop. Teams do this over months, and 2026 put the training data in January and the paper in May. The Kaji note on <a href='https://vanipy.com/kaji/stylometry-and-pan/#how-to-take-part'>how to take part in PAN</a> has the route and the state of the 2027 edition, where ten tasks are listed and every date is still TBA.",
        practice:
          "Do the first four steps for one PAN task. Read its page and write down what it asks for and what a submission must contain. Register at CLEF and on TIRA when that edition opens, and note the date it opens for 2027, which is still TBA. Download the training data, since a past edition's data is public on its task page, and run the task's baseline unchanged on your own machine, recording the number it scores. Done means the baseline ran and you have its score, not that you entered the competition. After that, the season is a decision you make with the plan from the previous stage in hand.",
      },
      {
        id: "cd93",
        kind: "practice",
        title: "Separate the code from the weights",
        lesson:
          "A repository being open says nothing about the model inside it. A post can list ten links and call it a stack; the useful question is what each link actually gives you. Three different things get called open: code you can clone (MuJoCo, Apache-2.0, public since August 2021), data you can download (Open X-Embodiment, robot episodes in one format), and a model you can only call (Gemini Robotics 2.5 sits behind a trusted-tester waitlist, and the ER model is a preview endpoint with a price list). The SDK is the clearest case: Apache-2.0 code whose own README says it is not an officially supported Google product and that most of what it does needs the tester program. A stack can be open at every layer except the one that thinks. The check costs a minute: the licence file, the archive banner, the README's access sentence, and the price page.",
        practice:
          "Take one claim of the form 'X is open source', from a post, a README or your own project. Write four lines: the licence; whether the repository is archived or says it is no longer maintained; what the README says you need before you can use it (an account, a waitlist, a GPU); and what it costs per million tokens or per hour, if anything. Then one sentence: what part of it you could use tonight. Done means the four lines are written and one of them surprised you.",
        tools: [
          { label: "Kaji: DeepMind's robotics stack, the ten links checked", url: "https://vanipy.com/kaji/deepmind-robotics-stack/", note: "web, read: each link against its own page, and which of the ten are archived" },
          { label: "google-deepmind/gemini-robotics-sdk", url: "https://github.com/google-deepmind/gemini-robotics-sdk", note: "the SDK, Apache-2.0, with the 'not an officially supported Google product' line in its README" },
        ],
      },
      {
        id: "cd94",
        kind: "practice",
        title: "Trace one robot command from camera to motor",
        lesson:
          "A robot that follows 'put the apple in the bowl' runs a chain, and every link in it can be open, rented or missing. A camera frame and the sentence go to an embodied-reasoning model, which finds the apple and plans the steps; a vision-language-action model turns the plan into joint targets; an SDK sends those targets to the hardware; a simulator lets you test the whole chain before anything moves. Writing the chain down, with the boundary of each piece marked, is what separates 'I read about a stack' from 'I know where it breaks'. The failures live at the seams you did not check: a plan in normalised image coordinates that your robot API cannot use, a model that needs a GPU you do not have, a simulator model whose licence is not the repository's licence.",
        practice:
          "Draw the chain for one task, 'pick up the cup', as five boxes: sense, plan, act, transmit, simulate. Under each box write what you would use and whether it is code you run, an API you call, or hardware. Mark the two seams you cannot test at home, and for each write the smallest substitute that keeps you moving: a recorded video instead of a camera, a scripted joint sequence instead of the policy, a Menagerie model instead of your own robot.",
        tools: [
          { label: "Gemini API: Gemini Robotics ER", url: "https://ai.google.dev/gemini-api/docs/robotics-overview", note: "the plan step: endpoints, limits and the price table" },
          { label: "MuJoCo Playground", url: "https://github.com/google-deepmind/mujoco_playground", note: "the simulate step: environments and tasks, with hardware workflows" },
        ],
      },
      // The three questions from Yoga's argument (Kaji: ai-subset-software-engineering),
      // at the end of Coding's AI run: whether to automate at all, what reliable and
      // safe mean in numbers, and who in the work is better or worse off. Not a joint:
      // no other path teaches deciding whether a task should be automated at all.
      {
        id: "cd95",
        kind: "practice",
        title: "Decide whether the work should be automated at all",
        lesson:
          "The first question is not whether a model can do the task. It is whether the task should be handed to a machine, and that question has an owner. Automation is cheap to try and expensive to un-adopt: someone has to watch the exceptions, answer for the wrong answers, and keep the old way alive until the new one is trusted. Computer science answers whether the work can be automated; the decision to automate is a different question, and it is usually made by whoever pays rather than by whoever will handle the failures. Write the case for and the case against before either side gets a demonstration, because a working demo settles the argument in the wrong direction.",
        practice:
          "Pick one task you do regularly, or one from a job you know. Write the case for automating it and the case against, five lines each: what the machine would do, what a person keeps doing, what happens when the answer is wrong, who notices, and what you would stop doing to check it. Then state the number the decision turns on: if the machine is right 90 times in 100, is the other 10 acceptable here, and who accepts them? Done means both cases are written, the number is stated with what it counts, and the name of the person who accepts the wrong answers is on the page.",
        tools: [
          { label: "Kaji: AI is a subset of software engineering", url: "https://vanipy.com/kaji/ai-subset-software-engineering/", note: "Yoga's argument and the three questions, with the SWEBOK pages read and the licensing premise checked" },
        ],
      },
      {
        id: "cd96",
        kind: "practice",
        title: "Say what reliable, safe and controllable means, in numbers",
        lesson:
          "Reliable, safe and controllable sound like things a system either has or lacks. Each one is a threshold someone can test, and a system whose threshold nobody wrote down is a system that cannot fail. Reliable is a proportion of what, measured how, over what period. Safe is the failure that must never happen plus the gate that stops it reaching a person. Controllable is who can stop it, how fast, and what state it is left in when they do. SWEBOK treats testing as a limited set of cases chosen from executions that are usually unbounded, so every number here is an estimate with a method attached, not a property the model carries.",
        practice:
          "For the task from the previous stage, write four lines: the reliability number with its denominator; the one failure that must never happen and the gate that blocks it; who holds the stop and how long the stop takes; and the evidence you would accept for each line, named as a test you could run or a log you could read. Then mark the one line you cannot test today. Done means four lines with numbers, a named owner for the stop, and one named gap.",
        tools: [
          { label: "Kaji: AI is a subset of software engineering", url: "https://vanipy.com/kaji/ai-subset-software-engineering/", note: "where each question comes from, and what SWEBOK says about AI in testing and in security" },
        ],
      },
      {
        id: "cd97",
        kind: "practice",
        title: "Check whether the people in it are better or worse off",
        lesson:
          "A component can pass its own tests and still leave the work worse. The usual shape: the machine is right most of the time, so the person who used to do the task now handles only the exceptions, with no authority to fix the cause. Their day becomes the machine's leftovers and they cannot make it better. A perfectly functioning AI component can be part of a profoundly dysfunctional system, and the people in it are how you find out. Draw the work before and after for each role and see who gained the judgement and who lost it.",
        practice:
          "Take the same task and draw the work twice, before and after automation. For each role write what they decide, what they check, what they do when it is wrong, and what they learn. Then name the one role whose work got worse and the smallest change that would fix it: an authority to overrule the machine, a route to report a wrong answer that someone actually reads, or a review of the errors on a schedule. Done means both drawings exist, one role is named, and the fix is specific enough that the person could accept or refuse it.",
        tools: [
          { label: "Kaji: AI is a subset of software engineering", url: "https://vanipy.com/kaji/ai-subset-software-engineering/", note: "the three questions and the dysfunctional-system case this exercise uses" },
          { label: "Kaji: Regulation by liability, who funds the audit seat", url: "https://vanipy.com/kaji/agent-regulation-audit/", note: "what happens when nobody outside is funded to check the system" },
        ],
      },
      {
        id: "cd77",
        kind: "practice",
        title: "Write the type before the function",
        lesson:
          "The course opens with the argument for a static type system, and it is a design argument rather than a safety one: writing the type first settles what the function takes and returns, and the type rules out whole families of mistakes before any test runs. Its worked example is wholemeal programming. Instead of a loop with an index that accumulates, write the two operations you actually mean and compose them: in place of the C-style 'acc = acc + 3 * lst[i]' the chapter writes 'sum (map (3*) lst)'. Richard Bird called the loop's cost 'indexities': you track the counter by hand, and two separate ideas, multiply each item and add them up, are fused into one statement that hides what it does.",
        practice:
          "Take one loop you have written, an accumulator, a counter or an index. Write the type of the function you actually wanted, what goes in and what comes out, before touching the body. Then rewrite the loop as the two operations it was fusing, with no index. Done means a sketch with the type written above it and no loop left.",
        tools: [
          { label: "Dasar Haskell, chapter 1: Pengenalan Haskell (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/01-intro.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian: the type-first and wholemeal argument is its Tema section. Nothing here needs Haskell installed.",
      },
      {
        id: "cd78",
        kind: "practice",
        title: "Make the illegal state unrepresentable",
        lesson:
          "An algebraic data type is a shape built from two moves: one of these (a sum) and all of these together (a product). Modelling a delivery as 'pending, or shipped with a tracking number, or delivered with a date' says in the type that a pending order has no tracking number, so no code can ask for one. The chapter builds these shapes from nothing, then shows pattern matching as the way to take one apart, case by case, with the compiler checking that every case is handled. Without sums you get the same thing from a sealed class, a tagged union, or an enum with its own record per case.",
        practice:
          "Take one record in your code with fields that are only meaningful sometimes: a nullable id, a status string, a type column. Rewrite it as named alternatives, then name one state the old shape allowed and the new one cannot express. Done means the type written out with its alternatives, and that illegal state in one line.",
        tools: [
          { label: "Dasar Haskell, chapter 2: Algebraic Data Types (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/02-ADTs.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The chapter's pattern matching is the half that makes the shape worth having.",
      },
      {
        id: "cd79",
        kind: "practice",
        title: "Name the pattern your loop is",
        lesson:
          "Most loops are one of a few recursion patterns, and the chapter names them: map to transform every element, filter to keep some, fold to combine into one value, and zip to walk two lists together. Once you can name the pattern, a loop stops being a special case and becomes one of four things you already know, which is why a library call can replace it and why someone else's recursion gets faster to read. Polymorphism is what makes a pattern reusable: map does not care what the elements are, only that it has a function from one type to another.",
        practice:
          "Collect five loops from your own code and write the pattern next to each. Then write one of them out by hand as a recursive function, with its base case and its step. Done means five loops labelled and one hand-written recursion, with the base case named.",
        tools: [
          { label: "Dasar Haskell, chapter 3: Pola rekursi, polimorfisme, dan Prelude (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/03-rec-poly.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The chapter's recursion patterns are the vocabulary the exercise asks you to use.",
      },
      {
        id: "cd80",
        kind: "practice",
        title: "Pass the function, not the copy",
        lesson:
          "Higher-order programming is what removes the near-duplicate: when two functions differ in one step, the step becomes a parameter and the rest is written once. The chapter pairs that with type inference, which is why the change stays cheap in a language that infers: you write 'sortBy(comparing(name))' and the compiler works the types out from the argument, so lifting a step into a parameter costs a line rather than a signature. It also shows where inference gives up, when a definition is too general to pin down, which is the error most people meet first.",
        practice:
          "Find two functions in your code that are the same except for one line. Lift that line into a parameter and delete the copy. Write the type of the result by hand, then compare it with what your compiler or type checker infers. Done means one function where there were two, and both types written side by side.",
        tools: [
          { label: "Dasar Haskell, chapter 4: Higher-order programming dan type inference (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/04-higher-order.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The type inference half explains why the refactor costs a line, not a signature.",
      },
      {
        id: "cd81",
        kind: "practice",
        title: "Name the capability, not the type",
        lesson:
          "A type class is a list of operations a type must support, and the chapter's contrast is with Java interfaces: a Haskell class can carry a default implementation, can be defined for a type you do not own, and can constrain a function without naming any type at all. The habit worth taking is to ask what a function needs from its arguments rather than what they are: a function that only compares and prints should say so, and then it works for anything that can. Languages without classes express the same thing with interfaces, protocols, traits or duck typing, at different costs in explicitness and in how early a mistake is caught.",
        practice:
          "Take one function that names a concrete type but only uses two operations from it. Write the smallest interface, protocol or trait that carries those two and nothing else, and make the function take that. Done means a signature that names the capability, and a note on the methods you left out and why.",
        tools: [
          { label: "Dasar Haskell, chapter 5: Polimorfisme lanjutan dan type classes (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/05-type-classes.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. Its comparison with Java interfaces is the part the exercise leans on.",
      },
      {
        id: "cd82",
        kind: "practice",
        title: "Defer the work that may never run",
        lesson:
          "Haskell evaluates an expression when its value is needed, not where it is written, and the chapter works through both halves: infinite structures become expressible and control structures become ordinary functions, while space and time get harder to reason about because a deferred computation still holds on to memory. You do not need a lazy language for the useful part. A log line built on every call and usually thrown away, a default computed before it is known to be unused, and a query run for a page nobody opens are the same waste, and all three can be moved behind a function.",
        practice:
          "Find one value your code computes on every call that is often not used: a message, a summary, a query, a default. Move it behind a function or a lazily evaluated value so it runs only when read, then measure one call path before and after. Done means the change plus one number from a measurement, even a rough one.",
        tools: [
          { label: "Dasar Haskell, chapter 6: Evaluasi lazy (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/06-laziness.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. Its cost section is the half that keeps the exercise honest: deferred work still holds memory.",
      },
      {
        id: "cd83",
        kind: "practice",
        title: "Fold it, don't accumulate it",
        lesson:
          "A fold replaces a loop that walks a structure and accumulates, and the chapter makes the two pieces explicit: the combining function and the starting value. A monoid adds the two laws that make combining safe to reorder and to split, an empty value that changes nothing and an operation that groups however you like, which is why a fold over a monoid can run in parallel or resume from a partial result. Sums, concatenation and set union are monoids. Average is not, and that is usually where a just-fold-it answer goes wrong.",
        practice:
          "Take one accumulator loop of yours. Write down the combining operation and the empty value, then check both laws on paper: does combining with the empty value change anything, and does grouping change the answer. Rewrite the loop as a reduce. Done means the reduce, plus a line naming the law that failed if one did.",
        tools: [
          { label: "Dasar Haskell, chapter 7: Fold dan monoid (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/07-folds-monoids.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The two laws are what the paper check in the exercise is looking for.",
      },
      {
        id: "cd84",
        kind: "practice",
        title: "Keep the effect at the edge",
        lesson:
          "The chapter's IO type marks a computation that talks to the world, and the mark earns its place: a function without it cannot read a file, send a request or print, so it can be tested by calling it. Most codebases have the same shape without the type, a core of functions that take values and return values and a thin layer that reads, writes and retries, and what goes wrong is the effect spread through the middle. Pushing it outward is a refactor rather than a rewrite: the middle starts taking its data as arguments.",
        practice:
          "Pick one feature and list every function in it that touches the outside world: a file, a network, a clock, a random number, the console. Move them into one place so the middle takes values in and returns values out. Done means a list or a sketch with the impure functions at the edge, and at least one middle function that now takes its data as an argument.",
        tools: [
          { label: "Dasar Haskell, chapter 8: IO (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/08-IO.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The exercise is the same idea without the type: the mark, then the move.",
      },
      {
        id: "cd85",
        kind: "practice",
        title: "Transform inside the box",
        lesson:
          "A functor is anything you can map over, and the chapter's point is that one idea covers a list, a maybe, a promise and a function waiting for an environment: the container differs, the operation does not. Once you see the shape, map stops being a list method and becomes the answer to 'I have a value in a context and a plain function'. That is why the same code can be written once for several containers, and why a library that takes a functor works with types its author never saw.",
        practice:
          "Take two container-ish types you already use: a list and an optional, a promise and a result, an array and a stream. Write the same transformation for both without unwrapping either by hand, then write one line on what the two have in common. Done means one function that works for both, and that line.",
        tools: [
          { label: "Dasar Haskell, chapter 9: Functor (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/09-functors.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The functor laws are what make the one function honest for both containers.",
      },
      {
        id: "cd86",
        kind: "practice",
        title: "Combine two contexts without unwrapping",
        lesson:
          "An applicative applies a function of several arguments to values that each sit in a context, without unwrapping them one at a time. The chapter builds it from the observation that map handles one argument and you need a way to chain the second, which is apply: with two optionals the result is present only when both are, and with two validations it is valid only when both are. The practical gain over a chain of early returns is that the combination is written once, in one place, instead of at every call site.",
        practice:
          "Take two values that can each be missing or invalid, and a function that needs both. Combine them with no early return and no null check, in whatever your language offers: an applicative, a combine helper, a builder. Done means the combination written once, plus one line on what the result is when the first value is missing.",
        tools: [
          { label: "Dasar Haskell, chapter 10: Applicative functor I (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/10-applicative.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. It is the chapter that separates one argument from several.",
      },
      {
        id: "cd87",
        kind: "practice",
        title: "Collect every error, not the first",
        lesson:
          "The second applicative chapter is where a choice becomes visible: the same combination that stops at the first failure can instead collect all of them, because nothing in the structure forces short-circuiting. That is the difference between a form that says the email is invalid and one that says everything wrong with the form at once, and it is a design decision rather than a library feature. A validator that returns a list of errors, combined with an operation that concatenates, is the usual way to get the second behaviour.",
        practice:
          "Take one validator in your code that stops at the first error. Change it to collect every error, then run both versions on the same input with three faults. Done means the two outputs for that input side by side, with all three faults in the second.",
        tools: [
          { label: "Dasar Haskell, chapter 11: Applicative functor II (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/11-applicative2.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. The second half is about the choice between stopping and collecting.",
      },
      {
        id: "cd88",
        kind: "practice",
        title: "Sequence the steps that depend on each other",
        lesson:
          "A monad is what you need when the next step depends on the previous result and a context has to be carried along: parse, then decide what to parse next; read a value, then use it to decide what to write. The chapter builds it after applicatives, and the order is the point: a monad can change the structure of the computation based on a value, which an applicative cannot. Most languages spell the same thing as then, await, ? or a pipeline, and the useful skill is telling a sequence of dependent steps from a list of independent ones.",
        practice:
          "Take a flow with three steps where each needs the previous result and any can fail. Write it twice: once as a chain you build by hand, and once in your language's own sugar for it. Done means both versions, plus one line on what the sugar hides.",
        tools: [
          { label: "Dasar Haskell, chapter 12: Monad (Indonesian translation of CIS 194, optional reading)", url: "https://haskell.web.id/lectures/12-monads.html" },
        ],
        toolsNote:
          "Optional reading, in Indonesian. It comes last because a monad is strictly more powerful than an applicative, and the chapter says why.",
      },
      {
        id: "cd-real",
        kind: "practice",
        title: "The programmer's certificate, and the national student contest",
        lesson:
          "This path already ends at real competitions: an accepted HackerRank submission, a finished TryHackMe room, and a PAN entry judged blind. What it does not yet name is the Indonesian credential and the national contest. The credential is the BNSP scheme for a junior programmer, assessed against the software development work standard by a licensed body, ten competency units, optional and not required by law, and the thing a vocational school or a government procurement may ask to see. The contest is GEMASTIK, the national student information technology event run by the higher education ministry, with eleven divisions including programming; universities register their teams, and the 2026 edition opened registration on 23 July.",
        practice:
          "Do one of the two. For the certificate: pick the junior programmer scheme, download its ten units and write, for each, the file or repository of yours that would evidence it, marking the ones you cannot evidence yet. For the contest: find your university's or campus's GEMASTIK selection and write its date and what the programming division asks. Done means either ten units are mapped to real artefacts with the gaps named, or the selection date and its requirement are written down.",
        tools: [
          { label: "BNSP scheme: Pemrogram Junior (Junior Coder), ten units", url: "https://lspmi.co.id/skema-sertifikasi/15", note: "read 29 Dec 2026: SKKNI software development, assessment fee stated" },
          { label: "GEMASTIK 2026: the national guide, eleven divisions", url: "https://kompetisicerdas.kemdiktisaintek.go.id/wp-content/uploads/2026/07/Panduan-GEMASTIK-2026.pdf", note: "read 29 Dec 2026: registration opened 23 July" },
        ],
      },
    ],
  },
  {
    id: "work", short: "Career", icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2 M3 13h18"/>',
    title: "Career",
    tagline: "Job hunting, growth and client work in one path",
    note: "Sanggup does not apply for jobs, find clients or do the work for you. Every application, client and decision is yours.",
    sources: [
      { label: "University of Pennsylvania Career Services: Write a Resume/CV", url: "https://careerservices.upenn.edu/channels/resume/" },
      { label: "University of Pennsylvania Career Services: Interview", url: "https://careerservices.upenn.edu/channels/interview/" },
      { label: "Situation, task, action, result (STAR), overview", url: "https://en.wikipedia.org/wiki/Situation%2C_task%2C_action%2C_result" },
      { label: "University of Minnesota HR: Managing Up", url: "https://hr.umn.edu/supervising/news/Managing-Practical-Approach-Working-Your-Supervisor" },
      { label: "StaffEng: Operating at Staff", url: "https://staffeng.com/guides/operating-at-staff/" },
      { label: "Gordon Training: the four learning stages behind the skill/confidence quadrant", url: "https://www.gordontraining.com/leadership/so-how-are-your-l-e-t-skills-coming-along/" },
      { label: "Situational Leadership (Hersey), overview", url: "https://situational.com/situational-leadership/" },
      { label: "US Small Business Administration: Choose a business structure", url: "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure" },
      { label: "OSS RBA: Indonesia's risk-based business licensing system", url: "https://oss.go.id/en" },
      { label: "Wikipedia: Elevator pitch", url: "https://en.wikipedia.org/wiki/Elevator_pitch" },
      { label: "Wikipedia: Stock dilution", url: "https://en.wikipedia.org/wiki/Stock_dilution" },
      { label: "StaffEng: the book and stories", url: "https://staffeng.com/book" },
      { label: "Yale Office of Career Strategy: Using AI in your job search", url: "https://ocs.yale.edu/channels/using-ai-job-search/" },
      { label: "Coursera: What Does a Consultant Do?", url: "https://www.coursera.org/articles/what-does-a-consultant-do" },
      { label: "SCORE: Becoming an Independent Consultant", url: "https://www.score.org/ct/western-connecticut/e-guides/becoming-independent-consultant/" },
      { label: "SCORE: Starting a Consulting Business", url: "https://www.score.org/sc/greater-aiken/e-guides/starting-a-consulting-business/" },
      { label: "Coursera: Freelancer Jobs and How to Get Started", url: "https://www.coursera.org/articles/freelancer" },
      { label: "US Small Business Administration: 10 steps to start your business", url: "https://www.sba.gov/business-guide/10-steps-start-your-business" },
      { label: "DJP: Kewajiban Perpajakan Freelancer (Indonesia tax duties)", url: "https://www.pajak.go.id/id/artikel/kewajiban-perpajakan-freelancer" },
      { label: "Wikipedia: Cold calling", url: "https://en.wikipedia.org/wiki/Cold_calling" },
      { label: "VanillaSoft: lead conversion study on follow-up persistency", url: "https://vanillasoft.com/resources/lead-conversion-study-telfer" },
      { label: "Wikipedia: Thomas-Kilmann Conflict Mode Instrument", url: "https://en.wikipedia.org/wiki/Thomas%E2%80%93Kilmann_Conflict_Mode_Instrument" },
      { label: "The Myers-Briggs Company: History and validity of the TKI", url: "https://ap.themyersbriggs.com/themyersbriggs-history-validity-tki.aspx" },
      { label: "Kaji: five conflict modes, explained", url: "https://vanipy.com/kaji/conflict-modes/" },
      { label: "Wikipedia: DARVO", url: "https://en.wikipedia.org/wiki/DARVO" },
      { label: "Kaji: DARVO, explained", url: "https://vanipy.com/kaji/darvo/" },
      { label: "Kaji: Ali Abdaal's 8-step business roadmap, read (one creator's advice, unverified)", url: "https://vanipy.com/kaji/start-a-business/" },
    ],
    stages: [
      {
        id: "ca1",
        kind: "practice",
        title: "Inventory your evidence",
        lesson:
          "University career-center guidance starts with evidence: a CV or resume is a tailored summary of what you have done and achieved, not a list of duties. Before any formatting, gather the raw material: real work, outcomes and numbers.",
        practice:
          "List your five most convincing pieces of work with the outcome of each. Then draft or update a one-page CV or profile from that list, cutting anything it does not support.",
      },
      {
        id: "cs1",
        kind: "practice",
        title: "Name the problem you solve",
        lesson:
          "Coursera's overview describes a consultant as an outside expert hired to analyze a situation and recommend what to do. Consulting starts from a specific problem you already know how to solve, not from a general offer of help.",
        practice:
          "Finish this sentence: 'I help ___ with ___ so they can ___.' Ground it in work you have actually done, and list two real examples as evidence.",
      },
      {
        id: "ca2",
        kind: "practice",
        title: "Tell achievement stories",
        lesson:
          "Interviewers and readers remember stories with shape. STAR gives the shape: the Situation, the Task you owned, the Action you took and the Result, ideally with a number. Three well-prepared stories cover most behavioral interview questions. Shared skill: the STAR structure is also practiced in <a href='#branding/br4'>Branding and creator</a> and in this Career path, as case studies.",
        practice:
          "Write three STAR stories from your ca1 list: one about delivering, one about a problem you fixed, one about working with people. Say each aloud in under two minutes.",
      },
      {
        id: "fr1",
        kind: "practice",
        title: "Pick one sellable service",
        lesson:
          "Freelancers sell specific outcomes, not hours of availability. Coursera's guide to getting started begins with choosing a service: one thing you can deliver well, this month, with proof.",
        practice:
          "Choose one service you can deliver this month. Write the offer in one sentence a stranger would understand, for example: 'I build a one-page website in a week.'",
      },
      {
        id: "fr2",
        kind: "practice",
        title: "Assemble proof",
        lesson:
          "Clients buy evidence. A small portfolio of two or three real examples outperforms a long CV, because it shows the actual deliverable they would receive. Structure each example as a STAR story: the Situation, the Task you owned, the Action you took and the Result. Shared skill: the STAR structure is also practiced in <a href='#branding/br4'>Branding and creator</a> and elsewhere in this Career path.",
        practice:
          "Put two or three examples of real work in one shareable place: a profile, a public repo list or a single page. If you have no client work yet, make one small sample project and label it as a sample.",
      },
      {
        id: "fr7",
        kind: "practice",
        title: "Choose between ideas: like it, can help, will pay",
        lesson:
          "If you have two or three service ideas, one quick filter is three yes/no questions: do I like helping these people, can I actually help them, and will they be happy to pay? An idea that gets three yeses is worth testing. This comes from one creator's advice (see the Kaji explainer, where it is marked as unverified), so treat it as a way to decide, not as proof.",
        practice:
          "Write your two or three ideas down and answer the three questions for each, honestly. Pick the one with the most yeses, and note which answer you are least sure about.",
        tools: [
          { label: "Kaji: Ali Abdaal's 8-step business roadmap, read", url: "https://vanipy.com/kaji/start-a-business/", note: "web, read: what the video advises, what is checked, and which parts are one creator's opinion" },
        ],
      },
      {
        id: "fr8",
        kind: "practice",
        title: "Talk to about 30 people before you commit",
        lesson:
          "Before building anything, talk to people who could have the problem. A common rule of thumb is about 30 conversations. You are listening for how they describe the problem now, what they have tried and what it costs them, not pitching. The number is a rule of thumb from the Kaji explainer, not a tested threshold.",
        practice:
          "Make a list of 30 people or places where your possible clients are. Talk to five this week and write down, in their words, the problem and what they do about it today.",
        tools: [
          { label: "Kaji: Ali Abdaal's 8-step business roadmap, read", url: "https://vanipy.com/kaji/start-a-business/", note: "web, read: what the video advises, what is checked, and which parts are one creator's opinion" },
        ],
      },
      {
        id: "fr9",
        kind: "practice",
        title: "Sell before you build: a small paid pre-order",
        lesson:
          "Words are cheap, money is not. A small paid pre-order from people you know is a stronger test than a compliment. Only take money for something you can really deliver, say clearly what and when, and check the rules where you live (for food or regulated services this is not covered here). Do not copy price targets from videos made for other countries; set a price that fits your clients.",
        practice:
          "Offer one small, specific thing to three people you know, with a date and a price, and ask whether they would pay for it. Write down who said yes, who said no and what they said.",
        tools: [
          { label: "Kaji: Ali Abdaal's 8-step business roadmap, read", url: "https://vanipy.com/kaji/start-a-business/", note: "web, read: what the video advises, what is checked, and which parts are one creator's opinion" },
        ],
      },
      {
        id: "fr10",
        kind: "practice",
        title: "Run a three-month test",
        lesson:
          "Give one idea a fixed trial instead of drifting between ideas: three months, one clear success mark such as one paying customer, and a date to review. At the review you keep, change or stop on purpose. The three-month window is one creator's suggestion, not a rule.",
        practice:
          "Write your idea, your success mark and your review date on one line. Put the review date in your calendar.",
        tools: [
          { label: "Kaji: Ali Abdaal's 8-step business roadmap, read", url: "https://vanipy.com/kaji/start-a-business/", note: "web, read: what the video advises, what is checked, and which parts are one creator's opinion" },
        ],
      },
      {
        id: "fr11",
        kind: "practice",
        title: "When they say 'let me think about it'",
        lesson:
          "A prospect who wants time to think often goes quiet. One approach from the Kaji explainer (a summary of Step 7 of one creator's video, second-hand and unchecked): book the next meeting before the current one ends, so the decision has a date. For a larger commitment, move forward as if it is a yes, collect what you need to start, and give a clear call-off deadline, such as 5 p.m. tomorrow. Only start work or take money in a way that is fair to them and legal where you live, and respect a no.",
        practice:
          "Write two sentences you could say at the end of a consultation: one that books the follow-up meeting right then, and one that offers a clear deadline to call it off. Say both aloud once, then use them in your next real conversation.",
      },
      {
        id: "ca3",
        kind: "practice",
        title: "Practice the interview",
        lesson:
          "Career centers treat interviews as a skill you rehearse: research the organization, answer aloud rather than in your head, and bring your own questions, since you are choosing them too. A mock run with a friend catches the rambling your inner voice forgives.",
        practice:
          "Do one mock interview with a friend playing the interviewer, using your STAR stories. Write down their two sharpest questions and your five questions for a real interviewer.",
      },
      {
        id: "cs2",
        kind: "practice",
        title: "Design one consultation",
        lesson:
          "A consultation is a working session with a shape: understand the client's situation, give a recommendation, agree on next steps. Preparing your questions in advance is what separates advice from chat.",
        practice:
          "Write a one-page plan for a 60-minute consultation on your cs1 problem: five diagnostic questions, what the client leaves with (verbal advice, a short written summary or a plan), and how you will follow up.",
      },
      {
        id: "cs3",
        kind: "practice",
        title: "Set expectations in writing",
        lesson:
          "SCORE's guides for independent consultants stress scope and expectations: exactly what is included, what is not, the timeline and the fee. Misunderstandings about scope are a common way a good engagement goes bad. For anything bigger than a one-person job, also name the roles with RACI (Responsible, Accountable, Consulted, Informed) and agree one measurable outcome, a KPI, for what success means. Shared skills: RACI and KPIs are also practiced in <a href='#network/cb3'>Network and community</a>.",
        practice:
          "Draft a one-page scope for your consultation: what you will do, what you will not do, the delivery date, the price (or 'free practice round'), and how changes are handled.",
      },
      {
        id: "fr3",
        kind: "practice",
        title: "Decide price and terms before you are asked",
        lesson:
          "Price by the project or by time, and fix the terms before anyone asks: what is included, how many revision rounds, and when payment is due. The US SBA's startup steps treat written terms as basic protection for both sides.",
        practice:
          "Write down your price for the fr1 service, what it includes, the number of revision rounds and when payment is due. Save it where you can paste it into a reply.",
      },
      {
        id: "fr5",
        kind: "practice",
        title: "Find clients: cold outreach, warmed up",
        lesson:
          "Cold calling means approaching potential clients who have had no prior contact with you. It reaches new people at low cost, but it is intrusive, has a high rejection rate, and many countries restrict it, for example with Do Not Call registries. Modern practice warms it up: work from a list of people who fit your service and dig to understand their situation before any contact. Shared skill: describing exactly who you serve is the segment stage in Branding and creator; first conversations are the <a href='#network/nt14'>Network and community</a> path.",
        practice:
          "Write a list of ten imaginary potential clients who fit your service. For one of them, draft a four-sentence first contact that shows you understand their situation and asks one small question. Do not send anything.",
      },
      {
        id: "fr6",
        kind: "practice",
        title: "Follow up without nagging",
        lesson:
          "A large study of sales interactions found persistency, structured follow-up, among the strongest predictors of a win, with the best outcomes when the first response came within about an hour and attempts were spaced across the first days. Following up is giving the decision another chance, not repeating the ask: each touch should add something useful. Decide your stop rule before you start.",
        practice:
          "Draft a three-touch follow-up plan for your draft contact: what each message adds, when you would send it, and after which attempt you stop and move on.",
      },
      {
        id: "ca6",
        kind: "practice",
        title: "Show evidence of your skills",
        lesson:
          "Career advisors describe AI fluency as judgment, directing tools, and evaluating what they produce, and note that employers look for it through hackathons, personal projects and communities rather than formal credentials. When drafting tools can polish anyone's document, the evidence behind it is what carries weight: things you built, results you measured, people who saw you do it.",
        practice:
          "Pick one skill you want to be hired for. List three concrete proofs you could show for it today, such as a project, a measured result or a person who watched you work. Circle the weakest one and write how you would strengthen it.",
      },
      {
        id: "ca7",
        kind: "practice",
        title: "Use AI as editor, then verify every line",
        lesson:
          "University career guidance is consistent: start from your own draft, use AI to improve it, and never accept suggestions blindly, because AI tools do not always use authoritative sources and can state things inaccurately. Your name sits on every claim in the application, so each sentence needs to be true and defensible in an interview. Keep identifying details out of tools you do not control.",
        practice:
          "Write one resume bullet in your own words. Ask any AI tool to improve it. Then check every sentence against evidence you could actually show, remove anything you cannot defend, and rewrite the final version in your own style.",
      },
      {
        id: "ca8",
        kind: "practice",
        title: "Choose what to learn next",
        lesson:
          "A useful split for the AI era: some tasks AI tools already do well, some judgments stay with people, and the valuable position is directing one while owning the other. Look at your own field rather than headlines: which of your weekly tasks could a tool draft, and which decisions would you never hand over?",
        practice:
          "List one task in your field that AI tools already do well and one judgment you would not hand to a tool. Then write one concrete learning step that moves you toward the judgment side, with a date.",
      },
      {
        id: "ca16",
        kind: "practice",
        title: "Place your skill and confidence honestly",
        lesson:
          "Luthfiyyah Hanifah Amari's lightning talk at IDSW 2026 about what good mentorship felt like to her as a junior engineer (her deck credits the four stages of competence and situational leadership as its inspiration) drew a two-by-two: skill on one axis, confidence on the other.<br><img src='quadrant.svg' alt='The four quadrants: 1 can't yet but confident, 2 can't yet and not confident, 3 can but not confident, 4 can and confident, with arrows from 1 to 2 to 3 to 4' style='display:block;max-width:100%;height:auto;margin:10px 0;border:1px solid #ddd5c7;border-radius:10px'> Can't yet but confident: enthusiasm outruns evidence, and you don't know what you don't know. Can't yet and not confident: you have noticed the gap, which is uncomfortable but accurate. Can but not confident: the skill is there and you have not registered it. Can and confident: evidence and self-image agree. The point is not to label yourself once; it is that each square calls for a different next move, and the map is a reflection aid, not a diagnosis or a ladder everyone must climb. Her closing slide made the same point: after quadrant 4 there is no finish line. Each skill has its own square, and a new task (her example: caching, DynamoDB) puts you back in quadrant 1; going back is normal, not a sign of failure.",
        practice:
          "Pick one skill you are actively learning. Place it in one of the four squares, then write the evidence for that placement: what you have actually finished, and what someone who has seen your work would say. Match the move: can't + confident, seek a real test or feedback before more enthusiasm; can't + not confident, get shown examples and close guidance early, then practice small and track completions; can + not confident, collect proof, have someone ask you 'what do you think?' instead of answering, and repeat real tasks until they feel ordinary; can + confident, teach it or take a harder scope.",
      },
      {
        id: "ca5",
        kind: "practice",
        title: "Manage up on purpose",
        lesson:
          "Managing up is consciously working with your supervisor to get the best results for you, your manager, and your organization. It is not flattery and not doing their job. Keep your progress visible so they never have to guess what you are doing or chase you for it. Tell them important news yourself, early, before they hear it from someone else; bad news travels and the source matters. And do not sit waiting for instructions: show initiative by picking the next useful step inside your authority and doing it, and when a decision needs their approval, bring a recommendation with your reasoning, not an unfiltered choice for them to solve. Flag risks early, while there is still time to act. Make your contribution tangible: what you moved forward, why it matters, and what is next, so your employer never wonders what they are paying for. Visible results and useful initiative, not looking busy. Shared skill: the update rhythm is the sync stage in <a href='#projects/pb9'>Projects and business</a>.",
        practice:
          "Write a one-page manager brief, real or imaginary: their top three priorities, how they prefer to get updates, and your next update with one risk flagged early plus what you are doing about it. Then add two lines: one piece of news you would deliver yourself before it reaches them another way, and one decision where you write your recommendation and reasoning first and ask only for approval.",
      },
      {
        id: "ca17",
        kind: "practice",
        title: "Pick a conflict mode at work",
        lesson:
          "Disagreement with a colleague or manager is normal; what you choose next matters more than the friction itself. The Thomas-Kilmann model names five modes along two axes: assertiveness about your own concerns and cooperativeness about the other person's. At work, collaborating fits when the outcome matters to both sides and there is time to dig into the real concerns; compromising fits a deadlock over something reversible; accommodating fits when the issue matters far more to the other person and the relationship is the real asset; avoiding fits only as a pause with a return time, since avoided work conflict usually comes back bigger; competing is reserved for the rare line you will not cross, because it spends trust. Choosing the mode before the conversation keeps the discussion about the problem instead of the people. One reaction pattern is worth naming on its own: DARVO, short for Deny, Attack, Reverse Victim and Offender, a term from psychologist Jennifer Freyd's 1997 work on how perpetrators respond to being held accountable. A colleague confronted about a harmful act may deny it happened, attack the person who raised it, and then claim to be the one wronged, and researchers cite the pattern as common in workplace bullying. The counter is to keep the discussion on the specific behavior and the facts, not to get pulled into defending yourself, and research finds that people who already know the pattern are less swayed by it. Shared skill: the five conflict modes are also practiced in <a href='#decisions/d5'>Decisions and priorities</a> and in <a href='#network/nt20'>Network and community</a>.",
        practice:
          "Write one current or recent work disagreement in a single line. For each of the five modes, write what it would look like in that situation and what it would cost. Pick the mode you will actually use, and write the first sentence you would say out loud.",
      },
      {
        id: "ca9",
        kind: "practice",
        title: "Grow toward staff engineer",
        lesson:
          "A staff engineer keeps growing on the technical track instead of moving into management. StaffEng's guides describe operating at staff as setting technical direction, mentoring, and unblocking work across teams: the job shifts from writing the most code to making the people and decisions around the code better. Impact is judged by what the whole group ships, not by personal output.",
        practice:
          "Take a fictional team of eight engineers with a struggling project. Write a one-page plan a staff engineer would lead: the technical direction in two sentences, two people you would mentor and how, and one cross-team blocker you would unblock first. Mark what you would deliberately not code yourself.",
      },
      {
        id: "ca10",
        kind: "practice",
        title: "Understand creating a corporation",
        lesson:
          "Incorporating turns a business into its own legal entity, separate from you: it can sign contracts, own assets and be sued, and your personal risk is usually limited to what you put in. The trade-offs are setup cost, ongoing reporting and tax rules that differ by country. The US SBA walks through choosing a structure (sole proprietorship, LLC, corporation) as one of the first launch decisions; Indonesia runs its own registration through the OSS risk-based licensing system, with company forms and rules that differ from the US. Treat the concept as general and the rules as country-specific: a lawyer or notary who knows your jurisdiction is part of the real cost.",
        practice:
          "Take a fictional two-person software studio. On paper, compare staying unincorporated versus forming a company: what each protects, what each costs in effort, and one situation where you would incorporate and one where you would wait. End with a list of three questions you would ask a local lawyer before filing anything.",
      },
      {
        id: "ca11",
        kind: "practice",
        title: "Build an elevator pitch",
        lesson:
          "An elevator pitch explains an idea, product or company in thirty seconds to two minutes: who it is for, what it does, why it is needed and how it happens. Its goal is not to close a deal on the spot but to earn the next conversation. A pitch you can say plainly, without jargon, is also the test of whether you understand your own idea.",
        practice:
          "Take a fictional company, such as a bike-repair subscription for apartment buildings. Write a pitch of at most eighty words covering who it serves, what it does, why now and how it works. Read it aloud and cut every word that does not help a stranger understand it.",
      },
      {
        id: "ca12",
        kind: "practice",
        title: "Sketch a pitch deck",
        lesson:
          "A pitch deck is the short slide story behind the pitch: the problem, your solution, who pays and how much, why your team can pull it off, and what you are asking for. Every number on a slide needs a source or an honest label as an estimate, because investors check. A deck supports the conversation; it does not replace it.",
        practice:
          "For the same fictional company, outline a ten-slide deck with one line per slide: problem, solution, market size, how it makes money, traction so far, competition, team, financial sketch, the ask, and what the money buys. Mark each number as sourced or estimate.",
      },
      {
        id: "ca13",
        kind: "practice",
        title: "Learn how finding investors works",
        lesson:
          "Raising money means finding investors whose stage, sector and cheque size match your company, then earning introductions and running meetings, usually over months. Not every business should raise: investment trades ownership and control for speed, and plenty of good businesses grow from revenue instead. Rejection is the default outcome, so a pipeline of many conversations matters more than any single one.",
        practice:
          "For the fictional company, list five imaginary investor profiles (for example: a local angel who knows logistics, a seed fund focused on consumer apps) with why each would care. Then write one paragraph on whether the company should raise at all, or fund itself from sales, with your reasoning.",
      },
      {
        id: "ca14",
        kind: "practice",
        title: "Spot equity traps before signing",
        lesson:
          "Equity deals have traps that only show up later. Dilution shrinks your ownership percentage whenever new shares are issued, and control dilution can cost you the company even while you keep shares. Term sheets carry more than valuation: board seats, veto rights and anti-dilution clauses shift power. Vesting, where founders earn their shares back over years, protects the company but surprises founders who skip the fine print. This is education, not legal advice; a startup lawyer earns their fee before you sign anything.",
        practice:
          "A fictional offer: 3 billion rupiah for 25 percent of the company, a board seat for the investor, and four-year founder vesting. List what the founders give up now, what they could give up later, and three questions to ask a lawyer before signing.",
      },
      {
        id: "ca15",
        kind: "practice",
        title: "Test a new direction before leaping",
        lesson:
          "Reinventing yourself works best as a series of small tests, not one dramatic leap. Changing direction starts with inventory: what you can do, what you want more of, and what you want to leave behind. Then probe the new direction cheaply, a side project, a course, a conversation with someone doing it, before committing money or quitting anything. Each test answers a real question, and several small yeses beat one big maybe.",
        practice:
          "Take a fictional professional curious about moving from administration into data work. Write their inventory in three lines, then design two cheap tests they could run this month, each with the question it answers and what result would count as a yes.",
      },
      {
        id: "cs4",
        kind: "milestone",
        title: "Milestone: run one real consultation",
        lesson:
          "Method only proves itself with a real person. A first round with someone you know, at no charge, is a normal way to test your plan and collect honest feedback.",
        milestone:
          "Run your consultation end to end with a real person who has the problem: preparation, session, summary, follow-up. Your client or a mentor confirms it happened and signs off.",
      },
      {
        id: "fr4",
        kind: "milestone",
        title: "Milestone: deliver one real job",
        lesson:
          "A first real job, even a small or free one, teaches what no reading does: quoting, scope creep, delivery and asking to be paid. Indonesian freelancers should also learn their tax duties early; DJP publishes the rules for pekerja bebas.",
        milestone:
          "Complete one real freelance job from first message to delivery and payment, or agreed free delivery. The client or a mentor confirms the delivery and signs off.",
      },
      {
        id: "ca4",
        kind: "milestone",
        title: "Milestone: run one real loop",
        lesson:
          "Preparation counts when it meets a real process: an application, a pitch or an interview for an actual opportunity, finished with a follow-up and your own notes on what to improve.",
        milestone:
          "Complete one real application, proposal or interview loop end to end. A mentor or trusted reviewer looks at your materials and debriefs the outcome with you, then signs off.",
      },
      {
        id: "ca-real",
        kind: "practice",
        title: "No career certificate and no career contest, and why",
        lesson:
          "Career has neither a credential nor a competition of its own, and pretending otherwise would be the worst kind of filler. Indonesia certifies occupations, not careers: the national work-competency certificate is issued per job, against that job's own standard, by a licensed body, which is why the other paths here can each name one and this one cannot. A career is the sequence of those jobs, and nothing assesses the sequence. There is no contest that judges a career either; the closest things are job interviews, performance reviews and promotions, which are decisions made by other people about one role at a time. The useful step at the end of this path is therefore to name which occupation's certificate you are actually accumulating towards.",
        practice:
          "Write the two roles you would take after this one, and for each: the certificate or licence that field asks for, where it is assessed, and whether it is required by law or only preferred. Then take your current role and write the one artefact from the last year that would survive a hiring manager reading it. Done means both future roles have a named credential with its issuer, and the artefact is named and findable, not described.",
        tools: [
          { label: "BNSP: the national certification body, and the licensed bodies it lists", url: "https://bnsp.go.id/lsp", note: "read 29 Dec 2026: certificates are issued per occupation, not per career" },
        ],
      },
    ],
  },
  {
    id: "hardware", short: "Craft", icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9"/>',
    title: "Craft",
    tagline: "Model it, print it, make it by hand",
    status: "prototype",
    note:
      "Tool-neutral builds written for sanggup, in six sub-skills: 3D modelling, digital facades, post-processing, hand craft, drawing and computer input. Modelling, printing, and small builds that add a motor, a sensor or a sheet of glass sit beside mending, small repairs and keeping plants alive. Blender is named because it is free and runs on an ordinary laptop, but every modelling exercise works in any polygon modeller, and the planning steps work on paper. This is not a professional CAD, animation, electronics, drawing or sculpting course, and it does not certify anyone. Three of the drawing stages cover colour choice in a painting program, from a video made in Photoshop, with Krita named as the free program, and one covers a single piece of construction, a hand built from three triangles; they do not teach line, form or perspective, and that one construction is not an anatomy course. Parts that carry load, hold water, seal gas or touch electricity need an engineer's review before anyone relies on them. Printing, materials, ventilation and print safety are covered by the 3D printing stage in this path.",
    sources: [
      { label: "Blender manual: Modeling", url: "https://docs.blender.org/manual/en/latest/modeling/index.html" },
      { label: "Blender manual: Mesh primitives", url: "https://docs.blender.org/manual/en/latest/modeling/meshes/primitives.html" },
      { label: "Blender manual: Mesh structure", url: "https://docs.blender.org/manual/en/latest/modeling/meshes/structure.html" },
      { label: "Blender manual: Mesh analysis", url: "https://docs.blender.org/manual/en/latest/modeling/meshes/mesh_analysis.html" },
      { label: "Blender manual: Object modifiers", url: "https://docs.blender.org/manual/en/latest/modeling/modifiers/index.html" },
      { label: "Blender manual: Scene units", url: "https://docs.blender.org/manual/en/latest/scene_layout/scene/properties.html" },
      { label: "Wikipedia: 3D modeling", url: "https://en.wikipedia.org/wiki/3D_modeling" },
      { label: "Wikipedia: 3D printing", url: "https://en.wikipedia.org/wiki/3D_printing" },
      { label: "NIOSH: Safe 3D printing is for everyone, everywhere", url: "https://www.cdc.gov/niosh/bulletin/2024/safe-3d-printing.html" },
      { label: "Play Conveyor: We Built Infinite Storage, Part 42 (a clear window, 7 Oct 2026)", url: "https://youtube.com/shorts/OYGgnQDBm8U" },
      { label: "Kaji: a clear 3D print, the two changes and what the video does not settle", url: "https://vanipy.com/kaji/clear-3d-prints/" },
      { label: "3Dnatives: Can your 3D printer weave? (FilaLoom, 22 Dec 2026)", url: "https://youtube.com/shorts/XxDK7_KU3Nc" },
      { label: "Kaji: FilaLoom, the parked tool and the printed anchors", url: "https://vanipy.com/kaji/filaloom/" },
      { label: "GitHub: johaas-ams/FilaLoom (STLs, assembly guide, Grasshopper scripts)", url: "https://github.com/johaas-ams/FilaLoom" },
      { label: "MinikPide: Feeling an Object That Doesn't Exist ($5 VR Glove)", url: "https://youtu.be/eax7zgx3JAM" },
      { label: "Kaji: a force-feedback glove finger for $5.28", url: "https://vanipy.com/kaji/force-feedback-glove-finger/" },
      { label: "Kaji: Pepper's Ghost, a floating image you can build at home", url: "https://vanipy.com/kaji/pepper-ghost/" },
      { label: "MuJoCo Menagerie: models of arms, quadrupeds and humanoids, each with its own licence", url: "https://github.com/google-deepmind/mujoco_menagerie" },
      { label: "MuJoCo Playground: environments, tasks and sim-to-hardware workflows", url: "https://github.com/google-deepmind/mujoco_playground" },
      { label: "Kaji: DeepMind's robotics stack, the ten links checked (read 27 Dec 2026)", url: "https://vanipy.com/kaji/deepmind-robotics-stack/" },
      { label: "Yamin Aghayev: She Turns Ordinary Plastic Mesh Into Luxury Handbags (a repost; its description credits solange.desiign)", url: "https://youtube.com/shorts/YcHT7nv94xs" },
      { label: "Kaji: plastic canvas bags, stitched panels and the edge", url: "https://vanipy.com/kaji/plastic-canvas-bags/" },
      { label: "Joey Toro: I Love Digital Facades !!! (a car painted over a photograph, then a plane in Blender)", url: "https://youtube.com/shorts/hi4sDfCcaLY" },
      { label: "Kaji: digital facades, the shark in Ocarina of Time and the matte painting behind it", url: "https://vanipy.com/kaji/digital-facades/" },
      { label: "Wikipedia: Matte painting", url: "https://en.wikipedia.org/wiki/Matte_painting" },
      { label: "Verve Painter: Taron's fluid dynamics painter, free version for Windows", url: "http://www.taron.de/verve/verve_download.html" },
      { label: "Aaron Rau: I Turned an AirPod Into a 3D Controller (an earbud as a 3D mouse, 26 Dec 2026)", url: "https://youtu.be/KT8e_IUYDF0" },
      { label: "Kaji: an AirPod as a 3D mouse, and what it does for the standup ball", url: "https://vanipy.com/kaji/airpod-3d-mouse/" },
      { label: "phyphox: phone sensors recorded and exported, free and open source", url: "https://phyphox.org/" },
      { label: "Visign: You've Been Picking Colors the Hard Way (LAB sliders against HSB, 6:03, 20 Dec 2026)", url: "https://youtu.be/HST75IVkXP4" },
      { label: "Kaji: LAB colour sliders, hue without moving the value", url: "https://vanipy.com/kaji/lab-color-sliders/" },
      { label: "Wikipedia: CIELAB color space (L*, a* and b*, and the perceptual-uniformity claim)", url: "https://en.wikipedia.org/wiki/CIELAB_color_space" },
      { label: "Wikipedia: HSL and HSV (HSB is HSV, and both are criticized for not separating colour attributes)", url: "https://en.wikipedia.org/wiki/HSL_and_HSV" },
      { label: "Adobe: LabColor values, L 0 to 100, a and b -128 to 127", url: "https://developer.adobe.com/photoshop/uxp/2022/ps-reference/colors/labcolor" },
      { label: "Krita manual: the specific colour selector, whose sliders follow the chosen colour space", url: "https://docs.krita.org/en/reference_manual/dockers/specific_color_selector.html" },
      { label: "Mallow's Art Tricks: Hands Are Just Three Triangles (1:06, published 26 Jun 2026)", url: "https://youtube.com/shorts/rViaMRAO9DI" },
      { label: "Kaji: hands are just three triangles, the construction drawn out", url: "https://vanipy.com/kaji/hand-three-triangles/" },
      { label: "Kaji: a printed frame that turns two IKEA filters into a purifier", url: "https://vanipy.com/kaji/nukit-starkvind-frame/" },
      { label: "MakerWorld: Nukit Tempest Euro Frame Air Purifier (STARKVIND)", url: "https://makerworld.com/en/models/2470181-nukit-tempest-euro-frame-air-purifier-starkvind" },
      { label: "GitHub: opennukit/Nukit-Open-Air-Purifier", url: "https://github.com/opennukit/Nukit-Open-Air-Purifier" },
      { label: "IKEA Indonesia: STARKVIND particle filter 004.936.10", url: "https://www.ikea.co.id/en/products/electronics-and-accessories/air-and-air-accessories/starkvind-art-00493610" },
      { label: "Kaji: PhotoBomb3D turns a photo into a foldable paper cube", url: "https://vanipy.com/kaji/photobomb3d/" },
      { label: "PhotoBomb3D, the free web app", url: "https://henrygetz.github.io/PhotoBomb3D/" },
      { label: "GitHub: HenryGetz/PhotoBomb3D", url: "https://github.com/HenryGetz/PhotoBomb3D" },
      { label: "QuikCuriosity: How People Make Objects Come Alive (projection mapping on a doorway, a snowman, a cube and a lamp, 28 Sep 2026)", url: "https://youtube.com/shorts/L8NvU0gmi_I" },
      { label: "Kaji: projection mapping, making a still object look alive", url: "https://vanipy.com/kaji/projection-mapping/" },
      { label: "Wikipedia: Projection mapping", url: "https://en.wikipedia.org/wiki/Projection_mapping" },
    ],
    stages: [
      {
        id: "dm1",
        sub: "3D modelling",
        kind: "practice",
        title: "Block out before detail",
        lesson:
          "Every model starts as a few big shapes. The Blender manual calls its primitives, the cube, cylinder, sphere, cone and plane, the starting points for modeling, and that is the right first move: get the overall size and proportions right with boxes and cylinders before any detail. A blockout is cheap to change, because moving one big shape is quick and moving two thousand small faces is not. Optional extra, about an hour: Dust3D is a free low-poly tool where you draw a skeleton and get a mesh back, which is the same blockout idea with nothing else around it. It is worth an hour because it makes the point plainly that a model is assembled shapes before it is detail. It is not the tool the later stages use; the reading behind it is <a href='https://vanipy.com/kaji/dust3d-and-blender/'>Dust3D and Blender</a>.",
        practice:
          "Pick an object within reach: a mug, a phone stand, a chair. Build it from three to six primitives only, moved, scaled and rotated into place, then stop there. Look at it from the front and the side, and write down the one proportion that is still wrong.",
        tools: [
          { label: "Blender", url: "https://www.blender.org/download/", note: "free, runs on an ordinary laptop" },
          { label: "Dust3D", url: "https://dust3d.org/", note: "optional, about an hour; free and MIT, the macOS build is Apple Silicon only, and the current download is here rather than the older itch.io build" },
        ],
      },
      {
        id: "dm2",
        sub: "3D modelling",
        kind: "practice",
        title: "Model to real measurements",
        lesson:
          "A model of anything that has to fit is a set of numbers, not a picture. Blender's scene units default to metric with one unit equal to a metre, and the scene's unit scale changes what those numbers mean, so check the scene units before you type any. Then measure the real object, with calipers or a ruler, and type those numbers instead of eyeballing the shape and scaling it later.",
        practice:
          "Measure one real object that has to fit something else: the screw spacing of a drawer handle, the diameter of a cable, the inner width of a lid. Model a simple copy at those numbers, and write each measurement next to the feature it controls.",
      },
      {
        id: "dm3",
        sub: "3D modelling",
        kind: "practice",
        title: "Keep the mesh clean",
        lesson:
          "A mesh is vertices, edges and faces, and the face type matters. The Blender manual notes that triangles are always flat, while quads deform well and are preferred for subdivision and animation, and a face with more than four sides triangulates unpredictably when it is not flat. That shows up as bad shading, and as bad slices when the part is printed. Use quads where the surface curves or bends, and keep the normals pointing outward.",
        practice:
          "Take your blockout and rebuild one rounded part with quads, with a loop of edges running where the shape bends. Then check the normals and flip any face that points inward.",
      },
      {
        id: "dm4",
        sub: "3D modelling",
        kind: "practice",
        title: "Build with modifiers",
        lesson:
          "A modifier is an operation kept on top of a mesh instead of baked into it. Bevel, mirror, array, subdivision and boolean are all in Blender's modifier list, and keeping the shape as a stack is what makes a model editable after the first version: a bevel width or a mirror axis can change later without a rebuild.",
        practice:
          "Model half of a symmetric object, a bracket or a clip or a small shelf, and mirror it with a modifier instead of copying faces by hand. Add a bevel to the edges that will be handled. Then change the bevel width once, to prove the stack still works.",
      },
      {
        id: "dm5",
        sub: "3D modelling",
        kind: "practice",
        title: "Check that it can be made",
        lesson:
          "A model that looks right can still be impossible to make. Blender's mesh analysis overlays exist mainly for 3D printing and name the usual failures: overhangs steeper than the printer can lay down, walls thinner than it can print, surfaces that intersect so inside and outside stop being clear, and distorted faces that triangulate unpredictably. The same checks catch a part someone will machine or mould: closed, thick enough, no stray intersections.",
        practice:
          "Run the checks on your part. Look for intersecting surfaces and thin walls, confirm it is a closed surface with no loose or doubled vertices, and if you have a slicer, open the exported file there and read what it reports. Write down the two problems you found and what you changed.",
      },
      {
        id: "dm9",
        sub: "3D modelling",
        kind: "practice",
        title: "Print a window that stays clear",
        lesson:
          "Clear filament does not give a clear part on its own. The bottom face is a cast of the build plate, and every plate carries some micro-texture to help parts release, so the window comes out with hundreds of tiny bumps that scatter light like privacy glass. A one-minute Play Conveyor short on printing window inserts shows the fix in two moves: stick glossy high-temperature tape on the smoothest plate so the first layer sits on something glassy, then widen the extrusion lines so fewer boundaries cross the window. The same part on a textured plate is milky however clear the plastic is. The video's own next test is the material, and it names neither the tape nor the settings.",
        practice:
          "Print one flat window, about the size of a phone, twice: once on your usual textured plate and once on the same plate covered with glossy high-temperature tape, with the extrusion lines widened on both. Hold each against a printed page and photograph both from the same angle. Done means both parts exist, the difference is visible in the photograph, and you can say which of the two changes did more of the work. Note the tape's bubbles and what they did to the surface.",
        tools: [
          { label: "Kaji: a clear 3D print", url: "https://vanipy.com/kaji/clear-3d-prints/", note: "web, read: the two changes, why the plate matters, and what the video leaves out" },
        ],
      },
      {
        id: "dm15",
        sub: "post-processing",
        kind: "practice",
        title: "Thermoform a printed sheet over a printed mould",
        lesson:
          "A printed part can be reshaped with heat, and the part that gets formed is the print itself. Cookiecad's 26-second update on its gift card box shows the technique: print the box half as an open mesh (35% hexagonal infill in the supplied profiles), warm it with a hairdryer until it goes slightly wavy, press it over a printed mould, then let it cool in that shape. A thin lattice softens in half a minute of hot air where a solid sheet would need an oven, which is what makes it work without a vacuum former. The V2 update answers what people hit first: four alignment pins on the base mould so the halves line up, and finger tabs on the top frame so your fingers stay further from the heated mesh. The model page asks for PETG or ABS on the mould, 5 to 6 PLA walls if you have only PLA, and 20 to 30 seconds of heat; the earlier video names the hairdryer and the few grams of PLA the box itself uses.",
        practice:
          "Print one mould and one mesh panel at a small size, using the model's own profile settings, in PETG or ABS for the mould if you have it. Heat the panel with a hairdryer, counting the seconds, and press it over the mould twice: once centred, once deliberately off centre. Note where the mesh thinned, tore or rolled at the edge, whether the panel was evenly wavy before you pressed, and whether warming the mould base first changed the result. Done means one formed half exists, the seconds it took are written down, and you can say which of the two presses came out better and why.",
        tools: [
          { label: "Kaji: thermoforming a printed mesh", url: "https://vanipy.com/kaji/thermoforming-printed-mesh/", note: "web, read: what the short shows, the two V2 fixes, what the model page adds, and what the reviewers report" },
          { label: "Cookiecad: thermoform gift card box update (V2)", url: "https://youtube.com/shorts/NDZhunQsmo8", note: "video, 0:26: the four pins and the finger tabs, filmed on the bench" },
          { label: "MakerWorld: Thermoformed Gift Card Box/Ornament", url: "https://makerworld.com/en/models/3742684-thermoformed-gift-card-box-ornament", note: "free model, three print profiles, the heat and material instructions, and the reviews" },
        ],
        toolsNote:
          "Any FDM printer that handles PETG or ABS, a hairdryer and a pair of hands are enough; nothing here needs a vacuum former. A print service or makerspace can print the mould if you do not own a machine, and PLA is what the maker uses for the formed part, though the mould wants a plastic that holds its shape when hot.",
      },
      {
        id: "dm14",
        sub: "3D modelling",
        kind: "practice",
        title: "Weave two materials at the seam",
        lesson:
          "Two plastics that do not bond can still be held together by shape. Beam interlocking is a slicer setting, off by default in Bambu Studio, OrcaSlicer and PrusaSlicer, that prints short beams of each material a few cells into the other wherever two materials meet inside one object, so the seam is mechanically locked instead of relying on one plastic sticking to the other. The slicers give it five numbers: beam width, direction, how many printed layers tall each beam is, how far the beams reach in, and how far from the outer wall they stay. Bambu's own page on the feature recommends 2 layers per beam, warns that fewer layers are stronger but more prone to defects, and names the pair it is and is not for: TPU and PETG bond easily, while TPU and standard PLA often separate, especially at the corners, so the setting makes a weak pair stronger rather than good. The reading is <a href='https://vanipy.com/kaji/beam-interlocking/'>the Kaji note</a>.",
        practice:
          "Slice the same two-material block twice and compare the seam layer by layer. Build it in Blender from two boxes that touch, each assigned a different filament, as one object about 40 x 20 x 10 mm, with one part rigid and one part a grip. Slice it in OrcaSlicer or Bambu Studio with interlocking off, open the preview at a layer inside the seam, and write down that layer number and that the seam is one straight line. Turn on beam interlocking, slice again, and look at the same layer: note the beams and the direction they run. Then change the beam layers from 2 to 3 and to 1 and write what each does to the pattern. If you can print, or can send the file to a print service or a makerspace, print the pair in TPU and PETG and pull the grip off each one. Done means both previews exist at the same layer, each setting you changed is written next to what it did, and, if you printed, which of the two failed first and where it failed.",
        tools: [
          { label: "Kaji: beam interlocking, the setting and its defaults", url: "https://vanipy.com/kaji/beam-interlocking/", note: "web, read: what the short shows, the five settings and their defaults, and the pairing Bambu warns against" },
          { label: "OrcaSlicer", url: "https://github.com/OrcaSlicer/OrcaSlicer/releases", note: "free; it slices and previews for a printer you do not own" },
          { label: "LucidPrism: beam interlocking in a slicer", url: "https://youtube.com/shorts/dk1B6yF_few", note: "video, 0:54: the seam with and without beams, rendered rather than printed" },
        ],
        toolsNote:
          "A free slicer on an ordinary laptop is enough for the preview, and the comparison works without a printer. Printing the pair needs a multi-material machine, an AMS, an MMU or a tool changer, or a print service or makerspace that has one.",
      },
      {
        id: "dm10",
        sub: "3D modelling",
        kind: "practice",
        title: "Anchor yarn inside a print",
        lesson:
          "A printer can hold yarn, not only plastic. FilaLoom, a tool-changing add-on from Delft University of Technology, parks a yarn depositor at the edge of the bed, picks it up, drags yarn from anchor to anchor and parks it again, all with the printer's own moves and no extra motor or electronics. The part that makes it work is smaller than the machine: anchors, stubby printed pillars with a crease or a hook, taller than the yarn is thick, with a crease about half its diameter. The yarn sits in the crease and the next layers print over it, so the yarn is held by geometry rather than glue. The makers' files are public under CC BY-NC 4.0 and modelled for a Bambu Lab A1: STLs, an assembly guide, five Grasshopper scripts and the paper preprint. The reading is <a href='https://vanipy.com/kaji/filaloom/'>the Kaji note</a>.",
        practice:
          "Design and print a small anchor panel, then lace it by hand. Model a flat panel about 80 x 60 mm with two rows of anchor posts, 5 mm tall and about 10 mm apart, each with a crease at half its height; measure your yarn first and make the crease about half its diameter. Print it in PLA or PETG with a brim. Lace one length of yarn zigzag from post to post, tie off both ends and pull firmly: note which posts held and which let the yarn slip. Then change one thing, a deeper crease, taller posts or wider spacing, print it again and compare. Done means two printed panels, a yarn run that stays put under a firm pull on the better one, and two sentences on what the change did.",
        tools: [
          { label: "Kaji: FilaLoom, the parked tool and the printed anchors", url: "https://vanipy.com/kaji/filaloom/", note: "web, read: what the short shows, the paper's numbers, and what the build assumes" },
          { label: "johaas-ams/FilaLoom on GitHub", url: "https://github.com/johaas-ams/FilaLoom", note: "optional: STLs, the assembly guide and the Grasshopper scripts for the full tool changer, CC BY-NC 4.0, modelled for a Bambu Lab A1" },
        ],
        toolsNote:
          "Any FDM printer and a soft cotton yarn are enough for this stage. The tool changer is the optional part, and it needs a Bambu Lab A1, PETG plus a needle, a compression spring and magnets.",
      },
      {
        id: "dm11",
        sub: "3D modelling",
        kind: "practice",
        title: "Print a linkage that stops a finger",
        lesson:
          "A force-feedback glove normally fights the hand one joint at a time, one actuator per joint or a tendon per finger, and the commercial ones sell for thousands: SenseGlove's own FAQ puts a pair of Nova gloves at EUR 4,499 and Nova 2 at EUR 5,999. MinikPide's one-finger rig takes a cheaper route. A finger's joints are not independent: when it curls, the distance from the MCP knuckle to the fingertip shortens, which is what the extra skin at each knuckle is for, so locking that one distance stops the whole finger, and his sentence for it is that if the fingertip cannot move, neither can the finger. The mechanism is a four-bar linkage, printed in about 5 g of PLA at 6 cents a finger, strapped over the index finger and attached at the tip. Two potentiometers at 23 cents each read the angle, and an N20 geared motor at $3.83 pulls through a DRV8833 driver at $1.32, one driver for two fingers, which puts his parts for one finger at $5.28 with cables, about $27 for five fingers plus the board he already owned. That number leaves out the failed prints, the printer, the soldering iron and four months of his time, and it is his arithmetic from the video rather than anything weighed or bought to check it. It can stop a finger and push it, and it cannot feel: there is no force sensor anywhere in it, so a wall feels like a wall because the finger stops, not because the rig knows how hard it presses. The reading is <a href='https://vanipy.com/kaji/force-feedback-glove-finger/'>the Kaji note</a>.",
        practice:
          "Model and print the linkage for one finger, then fit it and try to close that finger. Measure the distance from the knuckle to the fingertip with the finger straight, and the width of the finger, then model a four-bar linkage that runs from a strap at the base of the finger to a pad on the fingertip, with all four bars free to rotate. Print it in PLA and strap it on: with the linkage held still at the base the fingertip should not reach your palm, and with the linkage free the finger should close as usual. Write the two measurements you built to, the one part that did not fit, and the change you would print next. The motor, driver and potentiometers come after this and are not needed to prove the linkage; what they cost is in the lesson.",
        tools: [
          { label: "Kaji: a force-feedback glove finger for $5.28", url: "https://vanipy.com/kaji/force-feedback-glove-finger/", note: "web, read: the linkage idea, the cost table part by part, and what the number leaves out" },
          { label: "MinikPide: Feeling an Object That Doesn't Exist ($5 VR Glove)", url: "https://youtu.be/eax7zgx3JAM", note: "video, 5:34: the build, the demos and the bill on screen" },
        ],
        toolsNote:
          "A printer and a strap or a rubber band are enough for this stage. The motor, the driver and the potentiometers are optional, and at his prices they come to about $5 for one finger.",
      },
      {
        id: "dm12",
        sub: "3D modelling",
        kind: "practice",
        title: "Drive the linkage with a motor",
        lesson:
          "The print-and-fit stage proves that locking one distance stops a finger. This stage is what turns that into force feedback: a motor that holds the linkage and can push and pull it. The parts are an N20 geared motor at $3.83, a DRV8833 driver at $1.32 that runs two fingers, two potentiometers at 23 cents each to read the angle, and the linkage already printed, which is his $5.28 for one finger with cables. The board is the part that total leaves out: an ESP32-C3 was Rp49,500 in Jakarta on 19 December 2026 when we costed a glove, and one board covers five fingers. Two limits are worth knowing before building it. The force is small: the N20's datasheet gives 48.9 N mm of stall torque at 6 V, which at a 10 mm lever is about 4.9 N, roughly half a kilogram at the fingertip, and that is arithmetic on a guessed lever because the video gives no lever length. And it cannot feel: there is no force sensor anywhere in the rig, so the motor is told to push and nothing measures what the finger meets. A wall feels like a wall because the finger stops, not because the rig knows how hard it presses, and pressing harder on something solid does not make the motor push harder. The reading is <a href='https://vanipy.com/kaji/force-feedback-glove-finger/'>the Kaji note</a>.",
        practice:
          "Wire the motor and drive it from the board, then prove what it can do. Print a housing for the N20 and the DRV8833, wire the driver between the board and the motor, and connect both potentiometers to the board. Write the smallest loop that reads them and sets the motor either to hold the linkage where it is or to push it one way or the other on a key. Then run three tests and write down what each did: with the hold on, try to close the finger with your other hand; with the push on, watch the fingertip move without your hand moving it; and at the lowest push setting, close the finger anyway, which the hand should win. Add one sentence on what happens when you press the fingertip against something solid, and why the rig cannot tell. Done means the motor holds and moves the finger on command, all three tests are written down, and the one thing that went wrong, motor direction, a potentiometer reading backwards or a jitter at the hold, is named with what fixed it.",
        tools: [
          { label: "Kaji: a force-feedback glove finger for $5.28", url: "https://vanipy.com/kaji/force-feedback-glove-finger/", note: "web, read: the cost table part by part, the force arithmetic and what the number leaves out" },
          { label: "MinikPide: Feeling an Object That Doesn't Exist ($5 VR Glove)", url: "https://youtu.be/eax7zgx3JAM", note: "video, 5:34: the motor and driver in their housing, and the demos it drives" },
        ],
        toolsNote:
          "An ESP32 board, an N20 geared motor, a DRV8833 driver, two potentiometers and a 6 V supply are the parts. The driver and the motor leads need soldering; the rest works on a breadboard.",
      },
      {
        id: "dm21",
        sub: "3D modelling",
        kind: "practice",
        title: "Simulate the mechanism before you print it",
        lesson:
          "A printed linkage that fights itself costs a night of printing to find out. MuJoCo is a physics engine you install with pip, and MuJoCo Menagerie carries ready models of industrial arms, quadrupeds and humanoids, each with its own licence file; MuJoCo Playground adds tasks and hardware workflows on top. Loading an arm, moving its joints and watching what the geometry does answers in minutes what a slicer cannot: where the linkage binds, how far the finger really travels, and how much torque the joint is asked for. The model is not your print: tolerances, flex and the weight of your filament are not in it, so a simulation rules designs out, it does not sign one off.",
        practice:
          "Load one arm or gripper from Menagerie in MuJoCo and move it through the range your printed linkage would use. Write down three numbers: the joint angle where your linkage would bind, the travel at the tip, and the torque the joint is asked for at the heaviest point. Then compare with the printed part: which of the three did the print change, and by how much. Done means the three numbers are written down and you can say which one the simulation could not have told you.",
        tools: [
          { label: "MuJoCo", url: "https://github.com/google-deepmind/mujoco", note: "free, Apache-2.0; pip install mujoco, or the prebuilt binaries" },
          { label: "MuJoCo Menagerie", url: "https://github.com/google-deepmind/mujoco_menagerie", note: "the models; each model directory carries its own licence" },
          { label: "Kaji: DeepMind's robotics stack", url: "https://vanipy.com/kaji/deepmind-robotics-stack/", note: "web, read: which parts are open, and what a laptop can run" },
        ],
      },
      {
        id: "dm13",
        sub: "3D modelling",
        kind: "practice",
        title: "Build a pepper's ghost",
        lesson:
          "A sheet of glass at 45 degrees, a bright screen hidden out of sight and a dark room: you look through the glass at the real scene and see the screen's reflection land in it as a floating image. The geometry is what makes it work. The screen sits 90 degrees to your sightline, overhead or below, so the reflection comes back along it, and the image appears as far behind the glass as the screen sits in front of it, mirrored left to right, which is why a screen flat under the glass puts the ghost straight ahead of you. The cheapest version that looks like the trick is an A4 photo frame with glass at Rp46,200, the phone lying flat behind it playing a video on a black background; the 40 cm display case is about Rp220,000 in parts, 3 mm acrylic at Rp89,000, one-way film at Rp31,000, black velvet at Rp42,000 and a 5 m LED strip at Rp60,000; and the free first test is a sheet of clear plastic folded against the phone. Those are single listings seen on 18 December 2026, not checkout totals. Two limits are worth knowing. It is not a hologram: the light is a reflection of a flat screen, so the image is flat, faintly transparent and only visible from the reflection cone, and one sheet gives one viewpoint. And a bare pane reflects off both faces and doubles the image, which a thin sheet keeps close enough to read as one. The reading is <a href='https://vanipy.com/kaji/pepper-ghost/'>the Kaji note</a>.",
        practice:
          "Print a foot that holds a pane at 45 degrees over a phone lying flat, then prove the reflection lands where you say it does. The stand needs a tray for the phone, a ledge holding the pane at 45 degrees to the table, and a base wide enough that it does not tip; print it for the pane you actually have, an A4 frame's glass or a piece of 3 mm acrylic cut to size. Play a video with a black background and one bright subject, darken the room, and put a mark on the wall or object behind the glass. Stand at a marked spot and move the stand until the ghost sits on that mark. Write three things: the angle you printed, how far you can move your head sideways before the ghost slides out of the scene, and what the room light did to it. Then change one thing, black cloth behind the phone or a darker room, and say which mattered more. Done means the ghost lands on the mark from the marked spot, the head movement that breaks it is written down, and one sentence says what killed the effect most.",
        tools: [
          { label: "Kaji: Pepper's Ghost, a floating image you can build at home", url: "https://vanipy.com/kaji/pepper-ghost/", note: "web, read: how the optics work, the builds and their prices, and why a teleprompter uses glass" },
        ],
        toolsNote:
          "An A4 photo frame with glass, a phone and a room you can darken are enough. Clear plastic and the phone are the free test before anything is bought; acrylic, one-way film and black cloth are the upgrade.",
      },
      {
        id: "dm18",
        sub: "3D modelling",
        kind: "practice",
        title: "Repackage a game into a book you can play from",
        lesson:
          "The Playbooks set takes 26 existing board games and rebuilds each one as a book: the components live inside a book-shaped box, the spine carries a title, the whole thing sits on a shelf beside other books, and it opens into something you can play from. ForgeCore's 32-second clip shows the result, a cover customiser and a mini version for a Bambu Lab A1 Mini, and leaves the method to you, which is where the learning is. The conversion is a design problem in five parts: everything the game needs has to fit inside, the lid has to become the playing surface, the box has to close and stay closed, the outside has to read as a book beside its neighbours, and the whole thing has to fit a build plate. A hinge, if you print one, lives or dies on its clearance.",
        practice:
          "Take a small game you already own, or write one in an afternoon, and repackage it into a book: a book-shaped box with a spine that holds every component, opens into a surface you can play from, and closes on its own catch. Size it to a build volume you can use: your printer, a makerspace, or a print service's stated limit. Print a clearance test first, three pairs of bars at 0.2, 0.3 and 0.4 mm, and use the gap that moves freely for the hinge. Done means the components fit with the lid shut, the game can be played from the open book, the spine carries a title, and you can say which clearance you used and what the test showed. Then put it beside one of the published books: compare the fit of the components, how it reads on a shelf next to other books, and how the packing uses the space, and write down where yours differs and what you would change.",
        tools: [
          { label: "Kaji: converting a game into a book you can play from", url: "https://vanipy.com/kaji/playbooks/", note: "web, read: the conversion as the technique, what it asks you to solve, and what the clip leaves unstated" },
          { label: "ForgeCore: you can 3D print all my books", url: "https://youtube.com/shorts/q90qhwG5KKk", note: "video, 0:32: the shelf of games as books, the cover customiser and the mini version" },
        ],
        toolsNote:
          "Any FDM printer or a print service will do. The clearance test is three small parts and takes minutes; the book itself needs a build plate at least as large as the closed box, which is exactly the limit the A1 Mini version in the video is about.",
      },
      {
        id: "dm16",
        sub: "3D modelling",
        kind: "practice",
        title: "Scan a room with a lidar and one clock",
        lesson:
          "Lumirion is an open-source terrestrial scanner built by Tyler of the 9nl channel around a used Hesai Pandar 40P, a 40-channel spinning lidar made for cars. Mounted on its side, each of its ten turns a second measures one vertical slice of the room; a 4015 gimbal motor turns the whole head on a thrust bearing, an AS5600 magnetic encoder reports the head angle, and a Teensy 4.0 with a SimpleFOC Mini driver streams that angle to a Raspberry Pi 5 two hundred times a second. Everything, including a 12 V battery pack, rides in the rotating head so no cable crosses the joint. A lidar on a turning platform smears, because the beams move while the head moves, so each point is later rotated back by the angle at its own timestamp. One clock is doing the work survey-grade hardware usually does. Software is MIT; the printed parts and board are CC BY-NC-SA.",
        practice:
          "Price the build before you consider buying it: open the repository's bill of materials, list every line, and put the used Pandar 40P in a line of its own, because it dominates the total and its price moves with the second-hand market. Then, with no lidar at all, download DeskewStudio (free) and open a point cloud you can get hold of, a public PCD, PLY, LAS or NPZ file or a scan from a phone app, and measure one doorway in it. Measure the same doorway with a tape. Done means a priced list with the lidar separate, a cloud you can rotate and measure in, and the two measurements written side by side with the difference between them.",
        tools: [
          { label: "Kaji: Lumirion, a scanner from a used car lidar", url: "https://vanipy.com/kaji/lumirion/", note: "web, read: what the clip shows, how the two axes and the shared clock work, the licences, and what nobody published" },
          { label: "9nl: the scanner is now open source", url: "https://youtube.com/shorts/3qgZasuXnY8", note: "video, 0:25: the scanner on a tripod and the point clouds, no build detail" },
          { label: "Lumirion repository", url: "https://github.com/tthom289/Lumirion", note: "free: CAD, PCB, bill of materials, build guide, firmware and the Pi software" },
          { label: "DeskewStudio", url: "https://github.com/tthom289/deskewstudio", note: "free desktop app: deskew, calibrate, merge and measure point clouds; it opens PCD, PLY, LAS, LAZ and NPZ" },
        ],
        toolsNote:
          "No lidar is needed for the exercise; the desktop app and any point cloud will do. Building the scanner itself needs a used Pandar 40P, a Raspberry Pi 5 with an NVMe drive, a Teensy 4.0, a gimbal motor, an encoder and three printed PETG parts.",
      },
      {
        id: "dm17",
        sub: "post-processing",
        kind: "practice",
        title: "Dissolve the supports out of a print",
        lesson:
          "Some shapes cannot be printed without scaffolding, and the scaffolding is often the hard part: supports trapped inside a hollow or behind a delicate detail snap before they come out. PVA, polyvinyl alcohol, is a support material printed alongside the model that dissolves in water, and a 3Dnatives short (1:23) makes the comparison plain: it holds its shape until it meets water, like the film in a laundry pod, then goes. Print it beside the model and the temporary scaffolding can be washed out of places a tool cannot reach. The clip is honest that this is not a new material, and it names none of the costs: a second extruder or multi-material unit to print it, dry storage, price, print time, or what the dissolved surface looks like afterwards.",
        practice:
          "Slice one small object with an overhang you cannot reach, twice: once with the model's own material as support, once with PVA as the support interface if you have a second extruder or a multi-material unit. Print both, then dissolve the PVA one in water, following the material's own instructions for temperature and time. If you only have one extruder, print the same model split into two halves instead, and compare the support marks on the joined surfaces. Done means both parts exist, the trapped support is gone from one, the minutes in water are written down, and you can say whether the washed surface came out better or worse than snapped-off supports.",
        tools: [
          { label: "Kaji: PVA, the support that dissolves", url: "https://vanipy.com/kaji/pva-soluble-supports/", note: "web, read: what the short shows, how the material works, and what it leaves out" },
          { label: "3Dnatives: Ooey gooey 3D Printing", url: "https://youtube.com/shorts/ExeSzXXyVJI", note: "video, 1:23: the dissolve in water, and the laundry-pod comparison" },
        ],
        toolsNote:
          "PVA needs a printer that can feed a second material, and it wants dry storage between prints. Without a multi-material machine the split-model comparison teaches the same thing about support marks with the filament you already have.",
      },
      {
        id: "dm34",
        sub: "hand craft",
        kind: "practice",
        title: "Fold a printed photo into a waterbomb cube",
        lesson:
          "PhotoBomb3D is a free web app that wraps a picture onto a waterbomb crease pattern, shows the fold in 3D and prints one page that becomes a 2-inch cube. It is not a cube net with tabs and glue: it is the traditional waterbomb base, folded through six stages, and the picture is mapped so that no triangle crosses a crease, which is why the photo does not warp as the paper closes. Everything runs in the browser, the picture is never uploaded, and the last two stages tuck the tips into pockets, so the cube needs no glue. What the tool does not tell you is anything about the paper: no weight, no folding time, no photograph of a cube folded from a printed sheet rather than a render. It also prints on A4 as well as US Letter, which matters here, and it must print at 100%: a sheet scaled to fit makes a smaller cube than the size line promised.",
        practice:
          "Choose an image, either a photo of your own or one of the planet presets, and preview it in 3D. Before printing, write down what you expect to see on each of the six faces and which way up. Print one page on A4 at 100%, with the fold guides switched on for this first attempt, and note the printed size and the cube edge the app gives you. Fold through the stages: the waterbomb base, the diamond, the pockets, tucking the tips, then inflating the cube. Then check it four ways. Measure one edge and compare it with the size the app printed. Look at each face and say whether it is the part you expected and the right way up, because a mirrored face is the mistake this pattern invites. Squeeze the cube gently and see whether the tucked tips stay in. And set the paper cube beside the app's 3D preview and compare face by face. Done means the cube exists, the measured edge is written down next to the app's figure, all six faces are checked off against what you wrote before printing, and there is one note on what the paper did at the creases.",
        tools: [
          { label: "Kaji: PhotoBomb3D turns a photo into a foldable paper cube", url: "https://vanipy.com/kaji/photobomb3d/", note: "web, read: what the tool does, what it needs, the tests it passes, and what it leaves out" },
          { label: "PhotoBomb3D", url: "https://henrygetz.github.io/PhotoBomb3D/", note: "free web app, no account: preview the fold, print the sheet on A4 or Letter" },
          { label: "GitHub: HenryGetz/PhotoBomb3D", url: "https://github.com/HenryGetz/PhotoBomb3D", note: "MIT, the crease pattern and its six fold stages, the print exporter, and the tests" },
        ],
        toolsNote:
          "A printer that will hold 100% scale, one sheet of paper and a hard edge for the creases are the whole kit; the back of a spoon works if you have no bone folder. Ordinary 80 gsm office paper folds but does not hold an edge sharply, and heavier paper creases better and cracks more along the line, so the first attempt is worth making on the paper you actually have before buying any.",
      },
      {
        id: "dm33",
        sub: "post-processing",
        kind: "practice",
        title: "Build a purifier frame from a print and two filters",
        lesson:
          "A box frame with two IKEA STARKVIND HEPA filters for walls and four 140 mm fans for a lid is an air purifier, and it is the cheapest kind to own: the filter is the expensive part of any purifier and the fan is not. This frame is AoD Designer's FDM version of the Nukit Tempest Euro, Naomi Wu's open-hardware design, and he says he changed as little as possible beyond splitting large faces so they fit a printer. That split is the whole difficulty. He added no alignment or connection features, so the halves are joined by hand, by melting the seam with a soldering iron, fusing it with a 3D printing pen, gluing shim plates across it, or epoxy, and a seam that leaks is air that never goes through the filter. The upload is licensed CC BY-NC 4.0, so print it for yourself and do not sell it. It also has no reviews at all, so nothing on the page has been checked by anyone but the designer: no clean air delivery rate, no noise figure, no seal test, no filter life, and no bill for the filters, fans and power supply.",
        practice:
          "Order the two filters before you print anything, because the frame holds one specific filter and is worthless without them. Slice the designer's profile, mark every plate that is half of a face, and print the frame and the four TPU feet. Join the halves with the method you chose, set the M3 heat-set inserts with a soldering iron, then assemble: filters in the two filter faces, four fans on the exhaust face pulling air through the filters and pushing it out, the carbon filters taped outside if you have them, and a cotton pre-filter across the intake. Check it three ways while it runs. Hold a tissue at each seam: if it flutters, the seam leaks and the join needs another pass. Hold it at a filter face and at the fan face: it should be pulled in at the filter and pushed away at the fan. Then run it for an hour and check that no panel has come loose, no insert has pulled out and nothing rattles against the floor. Done means the frame is assembled, all three checks are written down with what you saw, and your print is set beside the designer's profile, ten plates, about 15.5 hours and roughly 670 g of PLA, with a note on where yours differed and why.",
        tools: [
          { label: "Kaji: a printed frame that turns two IKEA filters into a purifier", url: "https://vanipy.com/kaji/nukit-starkvind-frame/", note: "web, read: what the part is, what it fits, the licence, the Indonesian filter listings, and what nobody has reported" },
          { label: "MakerWorld: Nukit Tempest Euro Frame Air Purifier (STARKVIND)", url: "https://makerworld.com/en/models/2470181-nukit-tempest-euro-frame-air-purifier-starkvind", note: "free model, CC BY-NC 4.0, one print profile, the split-panel warning, and a review tab with nothing in it" },
          { label: "GitHub: opennukit/Nukit-Open-Air-Purifier", url: "https://github.com/opennukit/Nukit-Open-Air-Purifier", note: "the open-hardware family, GPL-3.0, and the claims about quietness and cost of ownership" },
          { label: "FilterBoxBuilder: design a Nukit frame around a filter you can buy", url: "https://www.filterboxbuilder.com/", note: "the parametric builder, if the STARKVIND filters stay out of stock" },
          { label: "IKEA Indonesia: STARKVIND particle filter 004.936.10", url: "https://www.ikea.co.id/en/products/electronics-and-accessories/air-and-air-accessories/starkvind-art-00493610", note: "Rp 199,000, out of stock online on 1 Jan 2027" },
          { label: "NIOSH: Safe 3D printing is for everyone, everywhere", url: "https://www.cdc.gov/niosh/bulletin/2024/safe-3d-printing.html", note: "ventilation, particles, and the hot end" },
        ],
        toolsNote:
          "The print is the cheap half. Two filters, four static-pressure fans, a 12 V supply rated at 2 A or more, M3 heat-set inserts and a soldering iron with an insert tip are the rest, and the fan spec that matters is static pressure, not airflow: an ordinary case fan stalls against a HEPA filter. The mains side is a real hazard, so check polarity and insulation before it is plugged in.",
      },
      {
        id: "j5",
        sub: "3D modelling",
        kind: "practice",
        title: "Understand 3D printing",
        lesson:
          "3D printing builds an object layer by layer from a digital model, most commonly by melting plastic filament (FDM). It shines at prototypes, replacement parts and shapes that are hard to make by hand. The practical route for a beginner is usually a makerspace, library or print service rather than buying a machine. NIOSH safety guidance: heated filaments release ultrafine particles and volatile compounds, so print in a ventilated space; the nozzle and bed cause burns, so let them cool; and check the material's own safety notes before printing anything that will touch food.",
        practice:
          "Pick one object around your home, real or imagined, that could break or go missing, such as a drawer handle or cable clip. Write whether a 3D-printed replacement makes sense, what material you would choose, and where you could get it printed without owning a printer.",
      },
      {
        id: "dm6",
        sub: "3D modelling",
        kind: "milestone",
        title: "Milestone: model and fit a real replacement part",
        lesson:
          "The first useful thing most people model is a replacement: a knob, a clip, a bracket, a lid. It is a fair first test because the part either fits or it does not, and no render hides a wrong measurement.",
        milestone:
          "Measure a real broken or missing part, model it, and get it made: printed at a makerspace, library or print service, or cut by hand from a paper template printed from the same model. Fit it to the real thing, note the one change you would make, and have someone who watched it fit sign off.",
      },
      {
        id: "dm7",
        sub: "3D modelling",
        kind: "practice",
        title: "Treat a generated model as a draft",
        lesson:
          "Text-to-3D and image-to-3D tools hand over a mesh in seconds. Treat it as a draft, not a part: check its scale against a real measurement, look at the topology, which usually arrives as dense triangles that are hard to edit, and check whether the surface is closed and facing outward before you build on it. A convincing turntable can still hide a hollow, inside-out or ten-times-too-large model.",
        practice:
          "Take one generated or downloaded model, real or fictional, and audit it: measure one dimension you can check against reality, list every problem you find (wrong scale, open surface, flipped faces, uneditable topology), and write the three fixes it needs before anyone could print or animate it.",
      },
      {
        id: "dm8",
        sub: "3D modelling",
        kind: "milestone",
        title: "Milestone: finish one model and hand it off",
        lesson:
          "Finishing is not the same as modelling: it means someone else can open what you made. A named file in a common format, the right scale, and one still image or a short turnaround that shows the shape. A model nobody else can open is a sketch.",
        milestone:
          "Take one thing from reference to a finished file, a real object or a part you designed. Export it in a format another person can open, an .stl, .obj or .glb, add one still image or turnaround, and give both to someone who opens the file and says whether it matches the reference. Sign-off required.",
      },
      {
        id: "dm19",
        sub: "hand craft",
        kind: "practice",
        title: "Make a card that never stops opening",
        lesson:
          "A never-ending card is one sheet scored into a grid and folded as an accordion, so the panels flip over and over instead of opening onto an inside page. A fold along a scored line turns one way and a fold along an unscored line turns the other, and that alternation is what makes the card cycle. The drawing comes second, on every face, so each opening shows something new. Mukta easy drawing's 53-second clip shows the whole sequence, scoring along a steel ruler, folding the zigzag, closing it into a book-shaped block and drawing a panda and a pink circle on two faces, and it gives no dimensions, no paper weight and no score depth.",
        practice:
          "Score a sheet into a grid of equal panels with light knife passes along a ruler, fold it as an accordion, and close it into a block. Before drawing anything, open and close it through the whole cycle and write down how many distinct faces appear and in what order. Plan a picture for each face, draw them, and check the card still cycles. Done means at least four distinct views without a torn score, and you can say how many faces you planned and why. Then put it beside the published card and compare the panel count, how flat it closes and how the drawings line up across the folds, and write down where yours differs.",
        tools: [
          { label: "Kaji: a card that never stops opening", url: "https://vanipy.com/kaji/never-ending-card/", note: "web, read: what the five frames show, the mechanism, and what the clip leaves out" },
          { label: "Mukta easy drawing: never ending birthday card", url: "https://youtube.com/shorts/OlJwzjiKBL0", note: "video, 0:53: scoring, the accordion, and the finished card opening" },
        ],
        toolsNote:
          "Paper, a ruler and a craft knife are the whole kit, and the back of a knife blade scores as well as a scoring tool. Paper weight decides whether the folds crack at the line, so test one sheet before committing to a design.",
      },
      {
        id: "dm20",
        sub: "3D modelling",
        kind: "practice",
        title: "Make a print read as a drawing",
        lesson:
          "A figure printed in one plastic reads as a solid object: a highlight slides across every curve and the eye reads volume. A comic drawing reads flat, because the colour changes in fields with a black boundary at each change and there is no highlight anywhere. FoGo Designer's Rogue statue is modelled for the second reading, and the designer's own words for it are a classic 2D comic book-style paint job with a hand-drawn look straight out of the comics. In the file that means the colour fields are separate regions with a boundary between them, so a slicer can give each region its own filament, and the black lines are thin geometry printed in black rather than drawn afterwards: a Creator 5 Pro owner reviewing the model reports that part of the black in the eyelashes did not print and that he recoloured it, which only happens to a colour the printer was asked for. Mike's Quest Log's 2:59 short shows the result at 422 mm, 16 plates and 114.3 hours in the multi-colour profile against 12 plates and 38.1 hours unpainted, and gives no method at all: no settings, no paint, no line width. The reviews supply the failures the clip leaves out, black missing from the eyelashes, thin walls on the right leg, a chest piece that came off its own supports, a heel that broke twice, and the designer's instruction to glue the arms last because the arm on the hip is modelled with a deliberate loose fit.",
        practice:
          "Model a small object of your own that has to read flat, a fist-sized head, a badge or a flat character cut-out, with two flat colours and one ink line between them, at a size that prints in about an hour. Draw the boundary as a shallow groove 0.6 to 0.8 mm wide, about two extrusion widths of a 0.4 mm nozzle, and give the groove its own material slot if your slicer takes one. Print it twice, once with the groove assigned black and once in a single colour. Photograph both at arm's length under the same light and put the two photographs side by side. Done means both parts exist, the photographs are side by side, and you can say which one reads as a drawing and what the line did to the shape at that size. Then put your photograph beside the shelf of figures in the clip and compare the line weight, how much black the figure carries, and whether the surface stays flat in the light, and write down where yours still reads as plastic and why.",
        tools: [
          { label: "Kaji: a printed figure that reads as a 2D drawing", url: "https://vanipy.com/kaji/cel-shaded-prints/", note: "web, read: what the eight frames show, where the look comes from, and what the clip leaves out" },
          { label: "Mike's Quest Log: 3D printed cell shaded Rogue", url: "https://youtube.com/shorts/YQHZ41fhPks", note: "video, 2:59: the shelf of figures, the print, and the finished statue beside Cyclops and Jean Grey" },
          { label: "MakerWorld: No AI - X-Men Rouge - 2D Paint", url: "https://makerworld.com/en/models/3479880-no-ai-x-men-rouge-2d-paint", note: "free model, two print profiles, the assembly warning, and the reviews that name the failures" },
        ],
        toolsNote:
          "Any FDM printer does this in one colour, and the ink line is then painted into the groove; a multi-material unit or a print service that has one prints the line in black in the same job. The groove has to be at least two extrusion widths wide or the line will not survive, and a matte filament keeps the surface from throwing the highlight that undoes the effect.",
      },
      {
        id: "hm1",
        kind: "practice",
        sub: "hand craft",
        title: "Mend clothes by hand",
        lesson:
          "Hand sewing has kept clothes alive for thousands of years and needs almost no equipment: a needle, thread and a few basic stitches fix most everyday damage. Sewing a button back, closing a split seam and hemming an edge cover most repairs, and the same stitches let you make simple accessories like pouches or scrunchies. Mending one thing teaches more than reading about ten.",
        practice:
          "Do one repair and one creation, real or on paper. Repair: take an item with a small defect, such as a loose button, a split seam or a fraying hem, and write the three hand-sewing steps to fix it. Create: plan one simple handmade accessory, such as a fabric pouch or scrunchie, listing the material, the stitches and the first seam. If you have a needle and fabric, do one of the two for real.",
      },
      {
        id: "hm2",
        kind: "practice",
        sub: "hand craft",
        title: "Handle small apartment repairs",
        lesson:
          "Many apartment annoyances are safe beginner fixes, such as reattaching peeling wallpaper, patching a nail hole or tightening a loose hinge, but the first step is always the same: check the material you are working on and follow the product's own instructions, because the wrong adhesive or filler damages the surface. Renters also check the lease before changing anything permanent. The boundary is clear: anything electrical, plumbing inside walls, gas or structural belongs to building maintenance or a licensed professional. Knowing where DIY ends is part of the skill.",
        practice:
          "List three small issues in a home, real or imagined, such as peeling wallpaper, a wobbly hinge and a nail hole. For each, write whether it is a safe DIY fix or a call-maintenance case. For one DIY case, note the material involved, which product instructions you would read first, and the first step.",
      },
      {
        id: "hm3",
        kind: "practice",
        sub: "hand craft",
        title: "Keep apartment plants alive",
        lesson:
          "Houseplants have different needs from outdoor plants, and each species has its own requirements for light, water and soil. Two habits prevent most trouble. The RHS watering guidance: do not water on a routine; check first, and water when the surface of the compost is dry. And use a pot with drainage holes, because roots sitting in water rot. Many popular houseplants tolerate shade and irregular watering because they evolved as understory plants or succulents. Match the plant to the room, not the other way around.",
        practice:
          "Pick one spot in a home, real or imagined, and note its light: bright window, indirect, or dim corner. Choose one plant type suited to that light, write its watering rule of thumb and its drainage setup, and add one sign that would tell you it is being overwatered.",
      },
      {
        id: "dm22",
        sub: "hand craft",
        kind: "practice",
        title: "Build a ram pump and measure what it delivers",
        lesson:
          "A ram pump is a drive pipe, two check valves, an air chamber and the water's own momentum. The waste valve hangs open until the flow is fast enough to lift it and slam it shut; the column behind it cannot stop at once, so the pressure jumps, the delivery valve opens and a little water goes up the delivery pipe; the pulse runs back up the drive pipe and reopens the waste valve, and the cycle repeats twenty to a hundred times a minute. Most of the water leaves through the waste valve. The share that arrives is the fall divided by the lift, times an efficiency of about 0.6, which is why the clip's 5 ft fall lifting 150 ft keeps one gallon in fifty. Two things decide whether a build works and the clip does not say them: the drive pipe wants to be three to seven times longer than the fall, of one diameter, as straight as possible, and the air chamber slowly gives up its air to the water, so it needs a snifting valve or an inner tube. Build it as a bench model with buckets, not as plumbing: anything that holds pressure in a house belongs to a plumber.",
        practice:
          "Build a small ram and measure it. Clemson's extension guide gives a parts list for a 3/4-inch PVC build: a drive pipe, two check valves, a tee for the air chamber, and a waste valve you can weight or spring. Run it from a bucket with about a metre of fall, and lift the water into a second bucket a metre or two above the pump. Measure the flow going in, the flow arriving over ten minutes, and the height you actually reached. Compute the efficiency as delivered times lift, over spent times fall, and compare the volume ratio with the clip's 50 to 1. Then change one thing, the weight on the waste valve or the air charge, and write what it did to the beat and to the delivered flow. Done means the measurements and the efficiency are written down, the comparison with the clip is made, and one adjustment is recorded with its effect.",
        tools: [
          { label: "Kaji: a ram pump, lifting water with the fall you already have", url: "https://vanipy.com/kaji/ram-pump/", note: "web, read: the cycle, the 60% figure, and what the clip leaves out" },
          { label: "The Universe Disagrees: pumping water without electricity", url: "https://youtube.com/shorts/RETLDEI6YOM", note: "video, 2:59: the build step by step, and the 50 to 1 it ends on" },
          { label: "Clemson Land-Grant Press: Homemade Hydraulic Ram Pump for Livestock Water", url: "https://lgpress.clemson.edu/journal/homemade-hydraulic-ram-pump-for-livestock-water/", note: "the parts list, the operation drawn step by step, and the $150 to $200 materials figure" },
        ],
        toolsNote:
          "PVC fittings, two check valves and two buckets from a hardware shop; Clemson's $150 to $200 is a 2019 US materials figure for a 3/4-inch build, and a smaller bench model costs less. No printer, no electronics, no mains water, and nothing here connects to a house's plumbing.",
      },
      {
        id: "dm23",
        sub: "hand craft",
        kind: "practice",
        title: "Stitch a stiff panel out of plastic canvas",
        lesson:
          "Plastic canvas is a sheet of stiff plastic grid, and it does two jobs at once: it holds the shape, and it gives every stitch a hole to go through. The short opens on a plain white sheet, a ball of twisted cord and a finished panel, and the panels are what make the bags: a flat piece stays flat, a fold keeps its crease, and a bag built from them stands up on a table with no frame inside. The cord is worked through the holes in rows until the grid is covered, each stitch looping through the row below, so the surface reads as knitted and the white grid shows through as short dashes where two rows do not quite meet. The cut edge is worked over too: a line of stitches along the border and, on the pieces in the clip, a row of scalloped loops over the edge. The panels are then joined edge to edge with the same cord, and the metal parts go through the grid: a turn-lock plate on the flap, a zip along the top edge, D-rings at the sides for a chain, with a bought handle and a tied ribbon on top. The clip never names the stitch, never shows the tip of the tool, and never says how many holes to the inch the sheet has.",
        practice:
          "Cover one panel and finish one edge. Cut a piece of plastic canvas about the size of a postcard, count the holes along one edge and write that number down, then work rows of twisted cord or yarn through the holes until no white grid shows in the middle. Finish one cut edge with a line of stitches, corner included, and time the panel. Then put it beside the panels in the clip and write three differences: how even the rows are, what happens at the corner, and whether your surface has the same fine ribbing or reads flatter. Done means the panel exists, the hole count and the time are written down, and the three differences are named with what you would change next time.",
        tools: [
          { label: "Yamin Aghayev: She Turns Ordinary Plastic Mesh Into Luxury Handbags", url: "https://youtube.com/shorts/YcHT7nv94xs", note: "video, 0:23: the sheet and the cord, the stitched panels and their scalloped edges, then the zip, the hardware and the finished bags" },
          { label: "Kaji: plastic canvas bags, the stitch and what the clip does not settle", url: "https://vanipy.com/kaji/plastic-canvas-bags/", note: "web, read: the material, the rows, the edge and the assembly as the frames show them, and the hole count, yardage, time and tool the clip never gives" },
        ],
        toolsNote:
          "A sheet of plastic canvas, a ball of twisted cord and a needle or a hook are the whole kit; the clip never shows the tool's tip, so which of the two you use is left open. The hardware, the chain, the handle and the ribbon are bought, and the clip does not say where or which. No printer and no machine are needed.",
      },
      {
        id: "dm24",
        sub: "computer input",
        kind: "practice",
        title: "Drive a screen with one finger",
        lesson:
          "A screen you cannot reach is still usable if the pointer comes to you. A trackball or a touchpad stays where it is put, so one finger moves a cursor and the arm never lifts, and a tablet or a phone shows that pointer as soon as a mouse is paired to it. The habit to build is small: the hand rests, the finger rolls, the screen answers. The other half is the keyboard, and the rule is the same one the positioning stages use, that it goes where the fingers already fall, on a cushion on the chest or in two halves at the sides. A keyboard you have to reach for is one you stop using within a minute.",
        practice:
          "Put a pointer that stays where it is put beside your hip, and do five fixed tasks without lifting your forearm: open an app, scroll a page, follow a link, type a sentence, close it. Write the five tasks down and time them on the first attempt. Repeat the same five after three sittings and write that time too. Then move the keyboard to where your fingers already fall and type one sentence with your elbows resting. Done means the five tasks are written, both timings exist, and the sentence was typed with the elbows down.",
        tools: [
          { label: "Kaji: working from bed, input with your arms down", url: "https://vanipy.com/kaji/working-from-bed/#input", note: "web, read: the pointer that stays put, the keyboard placements, and why the elbows carry the arms" },
        ],
        toolsNote:
          "A pointer that stays put and a keyboard small enough to rest on you. Nothing has to be bought first: a phone or tablet with an on-screen keyboard and any mouse that pairs will do for the first attempt, and the second timing is what tells you whether a better pointer is worth it.",
      },
      {
        id: "dm25",
        sub: "computer input",
        kind: "practice",
        title: "Type with two keys",
        lesson:
          "Two keys are enough for a whole alphabet. The dot and dash layout on an on-screen keyboard turns typing into short patterns tapped with one finger, and through the system's switch access it also takes an external button, so a hand that can press one spot can write. What it costs is speed, and speed is the thing to measure rather than assume: the same paragraph typed three times shows whether the habit is forming or the layout is the wrong one for you. One limit is not the learner's to fix and belongs in the record: Google documents the layout for English (United States) only, so what it does with Indonesian is the learner's own finding, and the practice asks for it in writing rather than leaving it as a guess.",
        practice:
          "Switch the on-screen keyboard to its two-key dot and dash layout and type a fixed twenty-word paragraph once a day for three days, writing the minutes and the errors each time. Then type the same paragraph with one-finger glide typing and compare. Done means three timings, three error counts, the glide typing comparison, and one line saying what the two-key layout did with Indonesian.",
        tools: [
          { label: "Kaji: working from bed, on-screen input when a keyboard is too much", url: "https://vanipy.com/kaji/working-from-bed/#input", note: "web, read: the two-key layout, its switch support and its language limit" },
          { label: "Google: write in Morse code with Gboard", url: "https://support.google.com/gboard/answer/9011881?co=GENIE.Platform%3DAndroid&hl=en", note: "the setup steps, the switch access route, and the English (United States) note on the page" },
        ],
        toolsNote:
          "Nothing to buy: the layout is built into the keyboard app. If your language is not the one the page documents, the line you write about it is the useful part, and it is the same line that would make the limit worth reporting upstream.",
      },
      {
        id: "dm26",
        sub: "digital facades",
        kind: "practice",
        title: "Paint a facade only one camera sees",
        lesson:
          "A scene only has to work from the camera. Anything behind the side the camera sees costs modelling, texturing and render time and returns nothing, so the cheapest scene is the one with only the visible faces. Joey Toro's short shows his version of it: a real photograph for the setting, and only the invented object painted, in a program that simulates paint. The photograph does the hard part for free, because a real street already carries the light, the wear and the clutter that make a place look lived in, and painting only the invented object puts the artist's work where the invention is. The craft has a name outside games, matte painting, and Wikipedia dates it to painted glass in 1907 and says the techniques are still used often in games. Two things decide whether the result sits in the photograph: the light on the painted object has to match the light in the picture, and the edge of the object has to be as soft and as imperfect as the photograph around it.",
        practice:
          "Take a photograph you took yourself, one clear view down a street, a yard or a room, and copy it. Paint one object that was not there on its own layer with a transparent background: a car, a stall, a sign, anything whose shape you can see whole. Before you start, write down which way the shadows fall in the photograph, and paint the object with its light coming from that side, with a shadow under it where it meets the ground. Save the cut-out as a PNG with the background removed. Done means the cut-out exists, the light direction is written down with the side of the photograph you read it from, and you have named the one place where your object still does not match the photograph and why.",
        tools: [
          { label: "Joey Toro: I Love Digital Facades !!!", url: "https://youtube.com/shorts/hi4sDfCcaLY", note: "video, 0:58: the shark on a plane, the painted car, and the settings photograph, read from frames and captions" },
          { label: "Kaji: digital facades, painting what the camera never sees", url: "https://vanipy.com/kaji/digital-facades/", note: "web, read: the method, the Ocarina of Time shark, matte painting as the named craft, and what the clip leaves out" },
          { label: "Verve Painter, the program the clip names", url: "http://www.taron.de/verve/verve_download.html", note: "Windows only, OpenGL 3.2 or higher, free version dated 29 June 2023" },
          { label: "Krita", url: "https://krita.org/", note: "free, Windows, macOS and Linux, if Verve will not run on your machine" },
        ],
        toolsNote:
          "Any painting program with layers and a transparent background will do; Verve is the one the clip names and it is Windows only, so Krita is the fallback. A photograph you took yourself avoids a licence question, and a phone camera is enough. No printer, no tablet, and no paid software are needed.",
      },
      {
        id: "dm27",
        sub: "digital facades",
        kind: "practice",
        title: "Put the painting on a plane",
        lesson:
          "The painting becomes scenery when it stands up in 3D at the right depth. In the clip the car is painted, then it goes on a plane in Blender with subdivisions, which is what lets a flat picture bend a little and catch light instead of reading as a poster. A plane is the cheapest geometry there is: one quad, subdivide it a few times, and it will take a shader and a shadow. The rule that makes the trick work is that the plane is only ever seen from the front, so it needs nothing on its back and nothing behind it. Blender's manual covers planes as primitives, subdivision as a modifier, and the shading that goes on them.",
        practice:
          "Open Blender, add a plane, and give it the cut-out from the last stage as its material, with the transparent parts set to alpha so the background photograph shows through. Subdivide the plane three or four times and bend it slightly so it is not perfectly flat. Stand it at the depth the photograph implies, put the camera where the photograph was taken, and light it to match. Render two images: one from that camera, and one from ninety degrees to the side. Done means both renders exist, the front one reads as a scene, and you have written one line about what the side view shows and whether that matters for the shot you wanted.",
        tools: [
          { label: "Blender", url: "https://www.blender.org/download/", note: "free, runs on an ordinary laptop" },
          { label: "Blender manual: Modeling", url: "https://docs.blender.org/manual/en/latest/modeling/index.html", note: "planes as primitives, modifiers and subdivision" },
          { label: "Kaji: digital facades", url: "https://vanipy.com/kaji/digital-facades/", note: "web, read: the six steps of the method and the light that gives a painted object away" },
        ],
        toolsNote:
          "Blender is free and does the whole job; the only file you need from outside it is the cut-out you painted. A photograph for the backdrop can be a phone picture laid on a second plane, and no plugin or add-on is required.",
      },
      {
        id: "dm28",
        sub: "digital facades",
        kind: "practice",
        title: "Build a scene from one photograph",
        lesson:
          "The trick scales from one object to a whole view. Distant buildings, mountains and trees are the common case, because nobody walks behind them: in games the camera is fixed or the player is kept away, so the back of a hill is never built. The clip's smallest example is a shark in the original Ocarina of Time, a flat image behind bars at the bottom of the Lakeside Laboratory pool, which the 3DS remake later gave depth to while still only showing its head. The cost is written into the method: the scene is correct from one position only, so the moment the camera moves the illusion is gone. What you get for that cost is a scene that takes an afternoon instead of a week.",
        practice:
          "Take one photograph with clear depth, such as a street that runs away from you or a yard with a wall at the back. Rebuild it as layers: a plane for the far background, a plane for the middle distance, and one painted object in front, each at the depth the photograph suggests, each cut out from the photograph or painted. Put one camera where the photograph was taken and render. Then put your render beside the photograph and write three differences: what is missing, what is the wrong colour, and what your render never shows at all. Done means the render exists, the three differences are written, and one line says where the camera could move to before the scene falls apart.",
        tools: [
          { label: "Joey Toro: I Love Digital Facades !!!", url: "https://youtube.com/shorts/hi4sDfCcaLY", note: "video, 0:58: buildings, mountains and trees as facades, and the painted car scene he built this way" },
          { label: "Kaji: digital facades, painting what the camera never sees", url: "https://vanipy.com/kaji/digital-facades/", note: "web, read: the one-camera rule, the matte painting history, and the unverified parts of the clip" },
          { label: "Wikipedia: Matte painting", url: "https://en.wikipedia.org/wiki/Matte_painting", note: "the craft's history, and the note that its techniques are used often in games" },
        ],
        toolsNote:
          "The same two programs as the earlier stages, and photographs you take yourself. Nothing is printed and nothing leaves the computer: this is a render, so the only cost is the afternoon.",
      },
      {
        id: "dm32",
        sub: "digital facades",
        kind: "practice",
        title: "Put the light on the object, not the wall",
        lesson:
          "Projection mapping is a facade you light instead of paint: the surface still reads as something else, but the shape is made by the projector and the object rather than by a camera. The method is one loop repeated. The projector stands still, a test grid goes up, and the image is warped until the grid's lines sit on the object's real edges and corners; only then does the content play. The short behind this stage spends its screen time on that grid, on a doorway, on the snow around a snowman, and on a white brick cube, because a curve needs more than four corners. Brightness sets the limit: about 2,200 lumens is the usual guidance for a room with indoor light, and a dark room is what lets a small, dim projector work at all. Two failures to expect: light already in the room washing the image out, and a projector that moves after the fit, which undoes the alignment.",
        practice:
          "Pick an object you can move: a shoe box, a cereal carton, a stack of books. Put it against a wall in the darkest room you have, set a projector on a table or the floor where nobody will knock it, and project a grid you make yourself, a border with evenly spaced lines drawn in a paint program and saved as a picture. Warp that image with the projector's own keystone, or with a free mapping tool, until the border sits on the object's edges and the inner lines bend at its corners. Then swap the grid for a photograph or a drawing and play it for a minute. Done means the object looks like it carries the image rather than like a rectangle of light with an object in front of it, and one line is written down saying what had to be moved and what still does not fit.",
        tools: [
          { label: "QuikCuriosity: How People Make Objects Come Alive", url: "https://youtube.com/shorts/L8NvU0gmi_I", note: "video, 0:22: a doorway, a snowman, a brick cube and a wall lamp, each shown with its grid before the image" },
          { label: "Kaji: projection mapping, making a still object look alive", url: "https://vanipy.com/kaji/projection-mapping/", note: "web, read: the step order, the 2,200-lumen and 20,000-lumen figures, and what the short never shows" },
          { label: "Wikipedia: Projection mapping", url: "https://en.wikipedia.org/wiki/Projection_mapping", note: "masking with opacity templates, the 3D route, edge blending, and the brightness guidance" },
        ],
        toolsNote:
          "Nothing has to be bought to try it: a borrowed projector, or a phone projector, is enough for a shoe box in a dark room, and the grid is drawn in Krita, which is free. A projector you own is the real cost, and its brightness is what decides how large an object you can light.",
      },
      {
        id: "dm29",
        sub: "3D modelling",
        kind: "practice",
        title: "Model a holder that puts a thing back the same way",
        lesson:
          "The ball in the video is a holder, not a device: the earbud inside it does the sensing, so the print's whole job is to capture the object so it cannot move relative to the shell, and to seat it at the same angle every time it goes back in. His version is two parts, a bottom half with a socket for the stem and a top half that screws on, and a base that takes the ball in any orientation. A socket is measured from the object, inside dimensions first, and an earbud is not symmetric, so it also needs a key, a flat or a notch that lets it sit only one way. The video shows the finished ball and never shows the inside, so how much play is too much is yours to find: mark the shell, seat the object five times, and look at where the mark lands.",
        practice:
          "Measure an object you own that has to sit in a socket, with calipers: the three dimensions the socket has to hold, plus the one feature that stops it turning. An earbud stem, a phone's edge, a battery or a marker all work. Model the two halves in Blender at those numbers, a bottom with the socket and a top that closes over it with a printed thread, a bayonet or a snap, then print it or send it to a print service or a makerspace. Seat the object and take it out five times, marking the shell at the object's own seam each time. Done means the print exists, each inside measurement is written next to the feature it controls, the five marks are photographed, and one line says how far the object drifted.",
        tools: [
          { label: "Kaji: an AirPod as a 3D mouse, and what it does for the standup ball", url: "https://vanipy.com/kaji/airpod-3d-mouse/", note: "web, read: the two-part ball, the base, and what the video never shows about the inside" },
          { label: "Blender", url: "https://www.blender.org/download/", note: "free, runs on an ordinary laptop" },
        ],
        toolsNote:
          "Blender is free and any polygon modeller does the same job. A printed thread is the part a beginner most often replaces with a snap fit, which is fine here: what has to hold is the socket, not the lid. A print service or a makerspace prints it if you have no machine, and PLA is enough for a holder that is not thrown.",
      },
      {
        id: "dm30",
        sub: "computer input",
        kind: "practice",
        title: "Record what a tilt sensor can measure",
        lesson:
          "Before designing around a sensor, find out which of your own motions it can see. The video gives no numbers, but its finding is plain: rotation from an earbud steers the model smoothly, while moving the object toward the face to zoom does not work at all, because the accelerations are too small, though the same sensor is good enough to count steps. The reason is the size of what you ask for. A rotation turns the sensor's axes by whole degrees, while a small zoom changes acceleration by a fraction of gravity, and the sensor's own noise sits between the two. So the test is a comparison: three motions against a reading taken while the phone lies still.",
        practice:
          "Install phyphox (free, open source) or any app that records the accelerometer and gyroscope and exports a file. Record three 20-second runs holding the phone the way you would hold the object: turn it left and right, then move it toward and away from your face, then slide it sideways. Then record 20 seconds with the phone still on the table. Export all four and, in a spreadsheet, write the range of the rotation rate in degrees per second and of the acceleration in metres per second squared for each run, beside the still run's range. Done means four recordings exist, the three ranges and the still range are written down, and one line says which motion you would hand to the sensor and which to another input.",
        tools: [
          { label: "phyphox", url: "https://phyphox.org/", note: "free and open source; reads the phone's sensors and exports the data" },
          { label: "Kaji: an AirPod as a 3D mouse", url: "https://vanipy.com/kaji/airpod-3d-mouse/", note: "web, read: what he found works and what does not, and what he kept a hand on the trackpad for" },
        ],
        toolsNote:
          "Nothing to buy: the phone is the sensor and the export is a file. The still run is the part not to skip, because without it every reading looks like signal, and the number you want is how far above the still range each motion gets.",
      },
      {
        id: "dm31",
        sub: "computer input",
        kind: "practice",
        title: "Hand the object to someone who does not use 3D software",
        lesson:
          "The video ends by ranking three setups, and gives one of them an unambiguous win: the bare earbud in the hand is the easiest way to let another person who is not used to navigating 3D look at your model themselves. That is a claim about people, not about hardware, and it takes ten minutes and one volunteer to test. What it does not settle is what the room sees, because the person holding the object is watching a screen: so the test has to record whether the object helped them talk about the part, or only helped them see it.",
        practice:
          "Take a small part with one feature that is only visible from one side, printed or borrowed. Ask someone who does not use 3D software to describe that feature to you, and let them hold the part while they talk; you drive the model on screen to follow what they say and you do not correct them. Time how long until they name the feature, and write the first thing they did with the part. Then repeat with the same person and the same part, but with them using the mouse on the model and no printed part in their hands. Done means both times are written down with that first move, and one line says which of the two made it easier for them to talk about the part.",
        tools: [
          { label: "Blender", url: "https://www.blender.org/download/", note: "free; any 3D viewer that opens your model works for this" },
          { label: "Kaji: an AirPod as a 3D mouse", url: "https://vanipy.com/kaji/airpod-3d-mouse/", note: "web, read: his three options and the one clear win he gives the held object" },
        ],
        toolsNote:
          "Two people, one part and any 3D viewer are the whole kit. The part can come from the holder stage or a print service, and nothing is recorded, printed or thrown for this test.",
      },
      {
        id: "dw1",
        sub: "drawing",
        kind: "practice",
        title: "Change the hue without changing the value",
        lesson:
          "The picker in most painting programs is HSB, hue, saturation and brightness, and the video opens on what that costs: change the hue and the value of the colour moves with it, so the brightness and saturation have to be set again for every new colour. LAB separates those. Wikipedia gives the axes: L* is perceptual lightness, 0 for black and 100 for white, a* runs from green to red, and b* from blue to yellow, which is why the presenter calls a and b warm and cool spectrums. The same article says CIELAB was intended as a perceptually uniform space, where a given numerical change corresponds to a similar perceived change in colour, and that it is not truly uniform but is useful for small differences. HSB makes no such claim: the article on HSL and HSV says both are criticized for not adequately separating colour-making attributes and for their lack of perceptual uniformity. The demonstration in the video is a row of blues. Lightened in LAB the hue drifts toward cyan as the colour gets lighter, and lightened in HSB the hue stays where it was and the swatch only goes pale, which is the flatness the presenter names.",
        practice:
          "Paint one simple subject twice, a rock, a mushroom or a tree, at about a thousand pixels, in a program whose picker can be switched between HSB and LAB. Write three values before either painting, a dark, a mid and a light, and keep the drawing and the brush work the same in both: one hard round brush, and one brush with colour dynamics on if your program has it. Do the first with the HSB picker only, the second with LAB only. Then put the two side by side, convert both to greyscale, and look at whether the three values still separate. Done means both paintings exist, the three-value plan is written, the two greyscale versions sit side by side, and one line says what happened to the hue as the LAB version lightened and whether the values survived the greyscale.",
        tools: [
          { label: "Visign: You've Been Picking Colors the Hard Way", url: "https://youtu.be/HST75IVkXP4", note: "video, 6:03: the two pickers side by side, the row of blues, and the colour-dynamics brushes" },
          { label: "Kaji: LAB colour sliders, hue without moving the value", url: "https://vanipy.com/kaji/lab-color-sliders/", note: "web, read: what the video teaches, what a first sitting looks like, and what it does not cover" },
          { label: "Krita", url: "https://krita.org/", note: "free, Windows, macOS and Linux; its specific colour selector can be set to a Lab colour space" },
          { label: "Adobe Photoshop", url: "https://www.adobe.com/products/photoshop.html", note: "paid, and the program the video uses; its picker is the one shown on screen" },
        ],
        toolsNote:
          "Krita is free and its specific colour selector lets you choose the colour space, with the sliders following it, so a Lab space gives L, a and b (Krita manual). Photoshop is what the video uses and it is paid. Whichever you use, write down the scale its Lab numbers are on: Adobe's own reference gives L from 0 to 100 and a and b from -128 to 127, and a picker showing percentages or 0 to 1 is the same axes counted differently. A mouse is enough here, because the shapes are simple and the point is the colour, not the line.",
      },
      {
        id: "dw2",
        sub: "drawing",
        kind: "practice",
        title: "Paint a scene in colours you did not plan",
        lesson:
          "The video's stress test is a landscape with trees, laid out from the ground and sky forward, with no colour plan at all: the presenter says they are not planning any colours, only the foundation for the ground and sky. Then the same scene returns in palettes that would normally read as a mistake, a crimson sky against a bony white tree, and saturated blue with orange where the cool colours are in the light and the warm colours are in the dark. The finding is stated twice: it works as long as the values are balanced, and when the painting is turned to greyscale the colour variation disappears while the picture still reads. The second line is the one a learner can check, because it says the palette is free and the values are not. What the video does not give is a value plan, a palette size or a colour count: the balancing is done by eye and never measured, so the comparison at the end of the practice is the only evidence there is.",
        practice:
          "Paint one landscape with trees at whatever size you already work, then paint the same scene again in a palette you would not have chosen: a red or crimson sky, a bone white trunk, saturated blue in the light and orange in the dark. Keep the drawing and the values the same in both. Then put your second painting beside the video's own published scenes in its stress test chapter, at 2:56, and compare three things: how far apart the values are in greyscale, how much of the frame is saturated, and whether the light side is cool or warm. Done means two paintings exist, each palette is written with the value it sits at, the greyscale versions are side by side, and three lines say where your second painting differs from the video's published ones.",
        tools: [
          { label: "Visign: You've Been Picking Colors the Hard Way", url: "https://youtu.be/HST75IVkXP4", note: "video, 6:03: the stress test chapter starts at 2:56, and its finished scenes are the comparison" },
          { label: "Kaji: LAB colour sliders, hue without moving the value", url: "https://vanipy.com/kaji/lab-color-sliders/", note: "web, read: the four palettes the video paints, and the greyscale check it uses to defend them" },
          { label: "Krita", url: "https://krita.org/", note: "free, and enough for both paintings; no paid software is needed" },
        ],
        toolsNote:
          "The two paintings are the same drawing twice, so the second one costs the time of a recolour rather than a second painting. If that is too much for one sitting, paint the second version as a colour study over the first, keeping the layers, and say so in the note. The greyscale check is the part not to skip: it is the only thing standing between an unusual palette and a muddy one.",
      },
      {
        id: "dw3",
        sub: "drawing",
        kind: "practice",
        title: "Choose the palette before you open the picker",
        lesson:
          "The video ends on its own costs, and the one that matters for practice is not about software: a hyper-reliance on LAB can dull your senses for planning colours, because the setup does a lot of the work, and the presenter adds that not every piece needs a lot of colour variation. The other two costs are worth knowing here: LAB is not as intuitive for beginners as HSB, and colour experiments can eat a session. A claim about a habit is tested by doing the opposite once, and five colours chosen before the file opens, each with its value and its place, is the smallest version of a planned palette. Anything added after the first stroke becomes an exception you have to write down, which is where the habit either holds or does not.",
        practice:
          "Take one new piece and choose five colours before you open the file, from something off the screen: a photograph you took, a fabric, a plant, a painted wall. Write each colour with the value it sits at, dark, mid or light, and where in the picture it goes, and date the list. Then paint the piece with only those five. If you add a sixth, write what it was for and what the five could not do. Done means the five-colour list exists and is dated before the first stroke, the painting exists, and one line says which colour you wanted to add and what the rule cost you.",
        tools: [
          { label: "Visign: You've Been Picking Colors the Hard Way", url: "https://youtu.be/HST75IVkXP4", note: "video, 6:03: the pros and cons summary at 4:20 is where the planning cost is stated" },
          { label: "Kaji: LAB colour sliders, hue without moving the value", url: "https://vanipy.com/kaji/lab-color-sliders/", note: "web, read: the three costs the presenter names, in its own section" },
          { label: "Krita", url: "https://krita.org/", note: "free; the picker can stay on LAB while the palette stays closed" },
        ],
        toolsNote:
          "Nothing is bought for this one: the palette comes from something you already own, and a phone photo of it is enough to sample from. The list is the exercise, so keep it in the same file as the painting, dated, rather than in your head.",
      },
      {
        id: "dw4",
        sub: "drawing",
        kind: "practice",
        title: "Start a hand as three triangles",
        lesson:
          "A hand is easier to start from three shapes than from an outline. A one-minute short by Mallow's Art Tricks builds it that way. The biggest triangle runs along the width of the wrist and comes to a point at the base of the index finger, and the video says it does not move. The second shares an edge with it and runs along the base of the other three fingers, and that top edge is the flexible one, which curves down as the hand cups. The third is the thumb, which turns as the thumb bone moves. The useful part is the edge the first two share: in the video's words the hand scrunches with the curve starting from that line, and drawn from the other side the same line is the fold on the palm, so one line serves whichever side you draw. It is a drawing rule and not anatomy. The short gives no proportions and no perspective, and it does not name which crease of the palm it means.",
        practice:
          "Draw the same hand three times, on paper or in any drawing program, at about the size of your own hand. For the first, put your own hand in front of you, copy the three triangles, and hang the fingers off the top edge before adding anything else. For the second, draw the hand cupped, so the top edge of the second triangle curves down. For the third, draw the palm instead, and use the shared edge as the fold. Done means all three drawings exist, each started from the three triangles rather than an outline, and one line says which triangle moved first and which one never moved at all.",
        tools: [
          { label: "Mallow's Art Tricks: Hands Are Just Three Triangles", url: "https://youtube.com/shorts/rViaMRAO9DI", note: "video, 1:06, published 26 June 2026: the three triangles and the edge the first two share" },
          { label: "Kaji: hands are just three triangles", url: "https://vanipy.com/kaji/hand-three-triangles/", note: "web, read: the three triangles drawn out, why the shared edge does the work, and what the short does not cover" },
        ],
        toolsNote:
          "Paper and a pencil are the whole kit, and a hand in front of you is the model. No program is needed. The third drawing is the one that tests the idea, because the palm is the view the video does not show.",
      },
      {
        id: "dm-real",
        kind: "practice",
        title: "The CAD certificate, and a CAD competition",
        lesson:
          "Craft has a real certificate and a real competition. The certificate is Autodesk's own: Certified User at entry level and Certified Professional above it, for AutoCAD, Fusion, Revit, Inventor, Maya and 3ds Max, sat at an authorised test centre, and there are centres in Indonesia that run it. It is an international vendor credential, optional, and nothing in law requires it; it is what a design office or a fabrication shop may ask for as evidence that you can drive the tool. The competition is IDCAD, an Indonesian CAD competition open to students, professionals and enthusiasts, run in the independence month with engineering design briefs, and there are furniture and product design contests alongside it.",
        practice:
          "Sit one practice paper for the Autodesk Certified User exam in the tool you use, closed book, and mark it. Then enter or prepare one competition entry: take a brief, model it, and produce the drawing set the brief asks for. Done means the practice score is written with the sections you failed, and one model exists with its drawings exported, ready to submit or already submitted.",
        tools: [
          { label: "Autodesk Certified User, sat at a test centre in Indonesia", url: "https://itc-indonesia.com/autodesk-certified-user-acu/", note: "read 29 Dec 2026: the exam and the fields it covers" },
          { label: "IDCAD Competition 2026: who may enter", url: "https://www.indonesiacad.com/competition", note: "read 29 Dec 2026: students, professionals and CAD enthusiasts" },
        ],
      },
    ],
  },

];

// Shared steps: one act taught in more than one path. Each entry lists every
// stage id that is the same act, so one tick counts in all of them and the step
// unlocks the next stage in every path that shares it. Only a step where one
// tick would serve both paths belongs here; a related skill that needs its own
// practice stays out (OKR versus KPI, a sync sheet versus a manager brief,
// BATNA versus a sponsorship offer). Issue #8.
window.SANGGUP_SHARED_STEPS = [
  { id: "conflict-modes", name: "Conflict modes (Thomas-Kilmann)", stages: ["d5", "ca17", "nt20"] },
  { id: "sop", name: "Write the SOP once", stages: ["bu3", "cb5", "tm1"] },
  { id: "raci", name: "RACI roles", stages: ["bu4", "cb3"] },
  { id: "continuity", name: "Continuity plan", stages: ["bu5", "s14"] },
  { id: "sponsor", name: "Sponsor offer", stages: ["cb6", "mk9"] },
  { id: "first-contact", name: "First contact message", stages: ["fr5", "nt14"] },
  { id: "water-rescue", name: "Reach or throw, don't go", stages: ["s8", "w_4"] },
  { id: "review-revise", name: "Get it reviewed, then revise", stages: ["w7", "sp6", "cd8", "u_6"] },
  { id: "retrospective", name: "Retrospective", stages: ["p4", "j4", "x_5"] },
  { id: "star", name: "STAR stories", stages: ["br4", "ca2", "fr2"] },
  { id: "urgency", name: "Urgent versus important", stages: ["p2", "f2"] },
  { id: "ai-claims", name: "Check the AI draft's claims", stages: ["c6", "tm6", "w6", "mk10", "pr6", "ca7", "sv6"] },
  { id: "ai-model", name: "Check the model or the solution", stages: ["dm7", "a_7"] },
  { id: "spacing", name: "Space your practice", stages: ["h8", "l_2"] },
  { id: "budget-cashflow", name: "One month of money in and out", stages: ["b2", "bs2"] },
  { id: "threats", name: "Name the threats before you act", stages: ["x_4", "sec1"] },
  { id: "rehearse-pushback", name: "Rehearse against the hardest pushback", stages: ["pr5", "ng6"] },
  { id: "fix-or-call", name: "Fix it, call someone, or leave it", stages: ["d6", "hm2"] },
  { id: "evacuation-drive", name: "Rehearse the evacuation route", stages: ["v_6", "s3"] },
  { id: "energy-log", name: "Keep a three-day log", stages: ["h13", "sc2"] },
  { id: "unit-price", name: "Compare two offers by unit price", stages: ["a_8", "b9"] },
  { id: "measure-to-fit", name: "Measure the thing it has to fit", stages: ["hm4", "dm2", "hm8"] },
];
