/**
 * NutriCalc Android - Data Storage & Food Database
 * preloaded with standard Telangana meals and the complete IFCT 2017 database (528 items).
 */

const DEFAULT_VEGETABLES = [
  {
    "id": "cooked_rice",
    "name": "Rice (Annam Cooked)",
    "category": "vegetable",
    "calories": 130,
    "protein": 2.7,
    "carbs": 28,
    "fat": 0.3,
    "icon": "rice_bowl"
  },
  {
    "id": "jonna_roti",
    "name": "Jonna Roti (Sorghum Flatbread)",
    "category": "vegetable",
    "calories": 220,
    "protein": 6.2,
    "carbs": 44,
    "fat": 2,
    "icon": "cookie"
  },
  {
    "id": "sajja_roti",
    "name": "Sajja Roti (Pearl Millet Flatbread)",
    "category": "vegetable",
    "calories": 232,
    "protein": 6.4,
    "carbs": 43,
    "fat": 3.6,
    "icon": "cookie"
  },
  {
    "id": "ragi_sankati",
    "name": "Ragi Sankati (Finger Millet Ball)",
    "category": "vegetable",
    "calories": 120,
    "protein": 2.5,
    "carbs": 25,
    "fat": 0.6,
    "icon": "lens"
  },
  {
    "id": "cooked_pappu",
    "name": "Pappu (Lentil Dal Cooked)",
    "category": "vegetable",
    "calories": 116,
    "protein": 6,
    "carbs": 20,
    "fat": 1.5,
    "icon": "dinner_dining"
  },
  {
    "id": "sambar",
    "name": "Sambar (Lentil & Veg Soup)",
    "category": "vegetable",
    "calories": 55,
    "protein": 2,
    "carbs": 9,
    "fat": 1.5,
    "icon": "soup_kitchen"
  },
  {
    "id": "rasam",
    "name": "Rasam / Charu (Spicy Soup)",
    "category": "vegetable",
    "calories": 25,
    "protein": 0.5,
    "carbs": 4,
    "fat": 0.8,
    "icon": "soup_kitchen"
  },
  {
    "id": "chapati",
    "name": "Chapati (Wheat Roti / Flatbread)",
    "category": "vegetable",
    "calories": 275,
    "protein": 9,
    "carbs": 55,
    "fat": 1.2,
    "icon": "cookie"
  },
  {
    "id": "yogabar_oats",
    "name": "Yogabar High Protein Oats",
    "category": "vegetable",
    "calories": 385,
    "protein": 20,
    "carbs": 54,
    "fat": 6.5,
    "icon": "grain"
  },
  {
    "id": "buffalo_milk",
    "name": "Buffalo Milk (Full Cream)",
    "category": "vegetable",
    "calories": 97,
    "protein": 3.8,
    "carbs": 5.2,
    "fat": 6.9,
    "icon": "local_cafe"
  },
  {
    "id": "cow_milk",
    "name": "Cow Milk (Standardised)",
    "category": "vegetable",
    "calories": 65,
    "protein": 3.2,
    "carbs": 4.7,
    "fat": 3.5,
    "icon": "local_cafe"
  },
  {
    "id": "majjiga",
    "name": "Majjiga / Buttermilk (Telangana style)",
    "category": "vegetable",
    "calories": 30,
    "protein": 1.5,
    "carbs": 2.5,
    "fat": 0.8,
    "icon": "water_drop"
  },
  {
    "id": "coconut_water",
    "name": "Coconut Water (Kobbari Bondam)",
    "category": "vegetable",
    "calories": 19,
    "protein": 0.7,
    "carbs": 3.7,
    "fat": 0.2,
    "icon": "water_drop"
  },
  {
    "id": "sugarcane_juice",
    "name": "Cheruku Rasam (Sugarcane Juice)",
    "category": "vegetable",
    "calories": 39,
    "protein": 0,
    "carbs": 9,
    "fat": 0,
    "icon": "water_drop"
  },
  {
    "id": "chai_tea",
    "name": "Irani Chai / Tea (with milk & sugar)",
    "category": "vegetable",
    "calories": 65,
    "protein": 1.2,
    "carbs": 10,
    "fat": 2,
    "icon": "local_cafe"
  },
  {
    "id": "filter_coffee",
    "name": "South Indian Filter Coffee",
    "category": "vegetable",
    "calories": 75,
    "protein": 1.5,
    "carbs": 11,
    "fat": 2.2,
    "icon": "local_cafe"
  },
  {
    "id": "soda_cola",
    "name": "Cool Drink (Cola / Thums Up / Limca)",
    "category": "vegetable",
    "calories": 40,
    "protein": 0,
    "carbs": 10,
    "fat": 0,
    "icon": "local_drink"
  },
  {
    "id": "ifct_a001",
    "name": "Amaranth seed, black (Thotakoora ginjalu / Ramdana)",
    "category": "vegetable",
    "calories": 1490,
    "protein": 14.59,
    "carbs": 59.98,
    "fat": 5.74,
    "icon": "grain"
  },
  {
    "id": "ifct_a002",
    "name": "Amaranth seed, pale brown (Thotakoora ginjalu / Ramdana)",
    "category": "vegetable",
    "calories": 1489,
    "protein": 13.27,
    "carbs": 61.46,
    "fat": 5.56,
    "icon": "grain"
  },
  {
    "id": "ifct_a003",
    "name": "Bajra (Sajjalu / Bajra)",
    "category": "vegetable",
    "calories": 1456,
    "protein": 10.96,
    "carbs": 61.78,
    "fat": 5.43,
    "icon": "grain"
  },
  {
    "id": "ifct_a004",
    "name": "Barley (Barley / Jau)",
    "category": "vegetable",
    "calories": 1321,
    "protein": 10.94,
    "carbs": 61.29,
    "fat": 1.3,
    "icon": "grain"
  },
  {
    "id": "ifct_a005",
    "name": "Jowar (Jonna / Jowar)",
    "category": "vegetable",
    "calories": 1398,
    "protein": 9.97,
    "carbs": 67.68,
    "fat": 1.73,
    "icon": "grain"
  },
  {
    "id": "ifct_a006",
    "name": "Maize, dry (Mokkajonna / Makka)",
    "category": "vegetable",
    "calories": 1398,
    "protein": 8.8,
    "carbs": 64.77,
    "fat": 3.77,
    "icon": "grain"
  },
  {
    "id": "ifct_a007",
    "name": "Maize, tender, local (Mokkajonna / Makka)",
    "category": "vegetable",
    "calories": 502,
    "protein": 3.57,
    "carbs": 22.69,
    "fat": 1.4,
    "icon": "grain"
  },
  {
    "id": "ifct_a008",
    "name": "Maize, tender, sweet (Mokkajonna / Makka)",
    "category": "vegetable",
    "calories": 405,
    "protein": 4.16,
    "carbs": 16.42,
    "fat": 1.35,
    "icon": "grain"
  },
  {
    "id": "ifct_a009",
    "name": "Quinoa (Kinwa)",
    "category": "vegetable",
    "calories": 1374,
    "protein": 13.11,
    "carbs": 53.65,
    "fat": 5.5,
    "icon": "grain"
  },
  {
    "id": "ifct_a010",
    "name": "Ragi (Ragi / Ragi)",
    "category": "vegetable",
    "calories": 1342,
    "protein": 7.16,
    "carbs": 66.82,
    "fat": 1.92,
    "icon": "grain"
  },
  {
    "id": "ifct_a011",
    "name": "Rice, flakes (Atukulu, Attukulu / Poha)",
    "category": "vegetable",
    "calories": 1480,
    "protein": 7.44,
    "carbs": 76.75,
    "fat": 1.14,
    "icon": "grain"
  },
  {
    "id": "ifct_a012",
    "name": "Rice, puffed (Maramaralu / Muramure)",
    "category": "vegetable",
    "calories": 1514,
    "protein": 7.47,
    "carbs": 77.68,
    "fat": 1.62,
    "icon": "grain"
  },
  {
    "id": "ifct_a013",
    "name": "Rice, raw, brown (Dampudu biyyam / Chawal)",
    "category": "vegetable",
    "calories": 1480,
    "protein": 9.16,
    "carbs": 74.8,
    "fat": 1.24,
    "icon": "grain"
  },
  {
    "id": "ifct_a014",
    "name": "Rice, parboiled, milled (Uppudu biyyam / Usna chawal)",
    "category": "vegetable",
    "calories": 1471,
    "protein": 7.81,
    "carbs": 77.16,
    "fat": 0.55,
    "icon": "grain"
  },
  {
    "id": "ifct_a015",
    "name": "Rice, raw, milled (Biyyam / Chawal)",
    "category": "vegetable",
    "calories": 1491,
    "protein": 7.94,
    "carbs": 78.24,
    "fat": 0.52,
    "icon": "grain"
  },
  {
    "id": "ifct_a016",
    "name": "Samai (Sama / Shavan)",
    "category": "vegetable",
    "calories": 1449,
    "protein": 10.13,
    "carbs": 65.55,
    "fat": 3.89,
    "icon": "grain"
  },
  {
    "id": "ifct_a017",
    "name": "Varagu (Karralu)",
    "category": "vegetable",
    "calories": 1388,
    "protein": 8.92,
    "carbs": 66.19,
    "fat": 2.55,
    "icon": "grain"
  },
  {
    "id": "ifct_a018",
    "name": "Wheat flour, refined (Maida pindi / Maida)",
    "category": "vegetable",
    "calories": 1472,
    "protein": 10.36,
    "carbs": 74.27,
    "fat": 0.76,
    "icon": "grain"
  },
  {
    "id": "ifct_a019",
    "name": "Wheat flour, atta (Sampurna godhuma pindi / Atta)",
    "category": "vegetable",
    "calories": 1340,
    "protein": 10.57,
    "carbs": 64.17,
    "fat": 1.53,
    "icon": "grain"
  },
  {
    "id": "ifct_a020",
    "name": "Wheat, whole (Godhumalu / Gehun)",
    "category": "vegetable",
    "calories": 1347,
    "protein": 10.59,
    "carbs": 64.72,
    "fat": 1.47,
    "icon": "grain"
  },
  {
    "id": "ifct_a021",
    "name": "Wheat, bulgur (Bulgur / Dalia)",
    "category": "vegetable",
    "calories": 1430,
    "protein": 10.84,
    "carbs": 69.06,
    "fat": 1.45,
    "icon": "grain"
  },
  {
    "id": "ifct_a022",
    "name": "Wheat, semolina (Godhuma rava / Gehun suji)",
    "category": "vegetable",
    "calories": 1396,
    "protein": 11.38,
    "carbs": 68.43,
    "fat": 0.74,
    "icon": "grain"
  },
  {
    "id": "ifct_a023",
    "name": "Wheat, vermicelli (Semiya / Siwain)",
    "category": "vegetable",
    "calories": 1392,
    "protein": 9.7,
    "carbs": 70.39,
    "fat": 0.45,
    "icon": "grain"
  },
  {
    "id": "ifct_a024",
    "name": "Wheat, vermicelli, roasted (Semiya / Siwain)",
    "category": "vegetable",
    "calories": 1423,
    "protein": 10.37,
    "carbs": 71.42,
    "fat": 0.49,
    "icon": "grain"
  },
  {
    "id": "ifct_b001",
    "name": "Bengal gram, dal (Sanaga papu / Chan-ki-dal)",
    "category": "vegetable",
    "calories": 1377,
    "protein": 21.55,
    "carbs": 46.72,
    "fat": 5.31,
    "icon": "grain"
  },
  {
    "id": "ifct_b002",
    "name": "Bengal gram, whole (Sanagalu / Chana, Kala chana)",
    "category": "vegetable",
    "calories": 1201,
    "protein": 18.77,
    "carbs": 39.56,
    "fat": 5.11,
    "icon": "grain"
  },
  {
    "id": "ifct_b003",
    "name": "Black gram, dal (Minapa pappu / Urad dal)",
    "category": "vegetable",
    "calories": 1356,
    "protein": 23.06,
    "carbs": 51,
    "fat": 1.69,
    "icon": "grain"
  },
  {
    "id": "ifct_b004",
    "name": "Black gram, whole (Minumulu Mapum / Chhilke wali urad dal)",
    "category": "vegetable",
    "calories": 1219,
    "protein": 21.97,
    "carbs": 43.99,
    "fat": 1.58,
    "icon": "grain"
  },
  {
    "id": "ifct_b005",
    "name": "Cowpea, brown (Bobbarlu / Lobia)",
    "category": "vegetable",
    "calories": 1340,
    "protein": 20.36,
    "carbs": 54.62,
    "fat": 1.15,
    "icon": "grain"
  },
  {
    "id": "ifct_b006",
    "name": "Cowpea, white (Bobbarlu / Lobia)",
    "category": "vegetable",
    "calories": 1340,
    "protein": 21.25,
    "carbs": 53.77,
    "fat": 1.14,
    "icon": "grain"
  },
  {
    "id": "ifct_b007",
    "name": "Field bean, black (Chikkudu ginjalu / Sem)",
    "category": "vegetable",
    "calories": 1155,
    "protein": 19.93,
    "carbs": 43.46,
    "fat": 0.92,
    "icon": "grain"
  },
  {
    "id": "ifct_b008",
    "name": "Field bean, brown (Chikkudu ginjalu / Sem)",
    "category": "vegetable",
    "calories": 1184,
    "protein": 19.9,
    "carbs": 45.24,
    "fat": 0.98,
    "icon": "grain"
  },
  {
    "id": "ifct_b009",
    "name": "Field bean, white (Chikkudu ginjalu / Sem)",
    "category": "vegetable",
    "calories": 1173,
    "protein": 19.84,
    "carbs": 44.53,
    "fat": 0.94,
    "icon": "grain"
  },
  {
    "id": "ifct_b010",
    "name": "Green gram, dal (Pesara pappu / Mug dal)",
    "category": "vegetable",
    "calories": 1363,
    "protein": 23.88,
    "carbs": 52.59,
    "fat": 1.35,
    "icon": "grain"
  },
  {
    "id": "ifct_b011",
    "name": "Green gram, whole (Pesalu / Mung)",
    "category": "vegetable",
    "calories": 1229,
    "protein": 22.53,
    "carbs": 46.13,
    "fat": 1.14,
    "icon": "grain"
  },
  {
    "id": "ifct_b012",
    "name": "Horse gram, whole (Ulavalu / Kulthi)",
    "category": "vegetable",
    "calories": 1379,
    "protein": 21.73,
    "carbs": 57.24,
    "fat": 0.62,
    "icon": "grain"
  },
  {
    "id": "ifct_b013",
    "name": "Lentil, dal (Lanka pappu / Masoor dal)",
    "category": "vegetable",
    "calories": 1349,
    "protein": 24.35,
    "carbs": 52.53,
    "fat": 0.75,
    "icon": "grain"
  },
  {
    "id": "ifct_b014",
    "name": "Lentil, whole, brown (Misur pappu / Masur dal)",
    "category": "vegetable",
    "calories": 1251,
    "protein": 22.49,
    "carbs": 48.47,
    "fat": 0.64,
    "icon": "grain"
  },
  {
    "id": "ifct_b015",
    "name": "Lentil, whole, yellowish (Misur pappu / Masur dal)",
    "category": "vegetable",
    "calories": 1246,
    "protein": 22.87,
    "carbs": 47.91,
    "fat": 0.61,
    "icon": "grain"
  },
  {
    "id": "ifct_b016",
    "name": "Moth bean (Motha)",
    "category": "vegetable",
    "calories": 1291,
    "protein": 19.75,
    "carbs": 52.09,
    "fat": 1.76,
    "icon": "grain"
  },
  {
    "id": "ifct_b017",
    "name": "Peas, dry (Batani / Sukhi Matar)",
    "category": "vegetable",
    "calories": 1269,
    "protein": 20.43,
    "carbs": 48.93,
    "fat": 1.89,
    "icon": "grain"
  },
  {
    "id": "ifct_b018",
    "name": "Rajmah, black (Barigalu / Rajmah)",
    "category": "vegetable",
    "calories": 1247,
    "protein": 19.01,
    "carbs": 49.59,
    "fat": 1.62,
    "icon": "grain"
  },
  {
    "id": "ifct_b019",
    "name": "Rajmah, brown (Barigalu / Rajmah)",
    "category": "vegetable",
    "calories": 1245,
    "protein": 19.5,
    "carbs": 48.83,
    "fat": 1.68,
    "icon": "grain"
  },
  {
    "id": "ifct_b020",
    "name": "Rajmah, red (Barigalu / Rajmah)",
    "category": "vegetable",
    "calories": 1252,
    "protein": 19.91,
    "carbs": 48.61,
    "fat": 1.77,
    "icon": "grain"
  },
  {
    "id": "ifct_b021",
    "name": "Red gram, dal (Kandi pappu / Arhar dal)",
    "category": "vegetable",
    "calories": 1384,
    "protein": 21.7,
    "carbs": 55.23,
    "fat": 1.56,
    "icon": "grain"
  },
  {
    "id": "ifct_b022",
    "name": "Red gram, whole (Kandulu / Arhar sabud)",
    "category": "vegetable",
    "calories": 1146,
    "protein": 20.47,
    "carbs": 42.48,
    "fat": 1.38,
    "icon": "grain"
  },
  {
    "id": "ifct_b023",
    "name": "Ricebean (Meth)",
    "category": "vegetable",
    "calories": 1265,
    "protein": 19.97,
    "carbs": 51.26,
    "fat": 0.74,
    "icon": "grain"
  },
  {
    "id": "ifct_b024",
    "name": "Soya bean, brown (Soya bean / Bhatmas)",
    "category": "vegetable",
    "calories": 1596,
    "protein": 35.58,
    "carbs": 12.79,
    "fat": 19.82,
    "icon": "grain"
  },
  {
    "id": "ifct_b025",
    "name": "Soya bean, white (Soya bean / Bhatmas)",
    "category": "vegetable",
    "calories": 1579,
    "protein": 37.8,
    "carbs": 10.16,
    "fat": 19.42,
    "icon": "grain"
  },
  {
    "id": "ifct_c001",
    "name": "Agathi leaves (Avise akulu / Agasthi)",
    "category": "vegetable",
    "calories": 295,
    "protein": 8.01,
    "carbs": 5.21,
    "fat": 1.35,
    "icon": "spa"
  },
  {
    "id": "ifct_c002",
    "name": "Amaranth leaves, green (Thotakoora / Chaulai)",
    "category": "vegetable",
    "calories": 128,
    "protein": 3.29,
    "carbs": 2.28,
    "fat": 0.65,
    "icon": "spa"
  },
  {
    "id": "ifct_c003",
    "name": "Amaranth leaves, red (Thotakoora / Chaulai)",
    "category": "vegetable",
    "calories": 140,
    "protein": 3.93,
    "carbs": 2.37,
    "fat": 0.63,
    "icon": "spa"
  },
  {
    "id": "ifct_c004",
    "name": "Amaranth leaves, red and green (Thotakoora / Chaulai)",
    "category": "vegetable",
    "calories": 132,
    "protein": 3.09,
    "carbs": 2.87,
    "fat": 0.53,
    "icon": "spa"
  },
  {
    "id": "ifct_c005",
    "name": "Amaranth, spinous, leaves, green (Mulla thotakura / Kantewali-notya)",
    "category": "vegetable",
    "calories": 110,
    "protein": 3.54,
    "carbs": 1.61,
    "fat": 0.36,
    "icon": "spa"
  },
  {
    "id": "ifct_c006",
    "name": "Amaranth, spinous, leaves, red and green (Mulla thotakura / Kantewali-notya)",
    "category": "vegetable",
    "calories": 99,
    "protein": 2.8,
    "carbs": 1.45,
    "fat": 0.34,
    "icon": "spa"
  },
  {
    "id": "ifct_c007",
    "name": "Basella leaves (Bachhali / Palak)",
    "category": "vegetable",
    "calories": 82,
    "protein": 1.57,
    "carbs": 2.01,
    "fat": 0.45,
    "icon": "spa"
  },
  {
    "id": "ifct_c008",
    "name": "Bathua leaves (Pappukura / Bathua sagu)",
    "category": "vegetable",
    "calories": 116,
    "protein": 2.5,
    "carbs": 2.56,
    "fat": 0.44,
    "icon": "spa"
  },
  {
    "id": "ifct_c009",
    "name": "Beetroot leaves (Beet root / Chukandhar sag)",
    "category": "vegetable",
    "calories": 145,
    "protein": 2.38,
    "carbs": 3.86,
    "fat": 0.75,
    "icon": "spa"
  },
  {
    "id": "ifct_c010",
    "name": "Betel leaves, big (kolkata) (Thamala paku / Pan ka patha)",
    "category": "vegetable",
    "calories": 202,
    "protein": 2.51,
    "carbs": 7.37,
    "fat": 0.75,
    "icon": "spa"
  },
  {
    "id": "ifct_c011",
    "name": "Betel leaves, small (Thamala paku / Pan ka patha)",
    "category": "vegetable",
    "calories": 183,
    "protein": 2.62,
    "carbs": 6.16,
    "fat": 0.75,
    "icon": "spa"
  },
  {
    "id": "ifct_c012",
    "name": "Brussels sprouts (Chinna cabbage / Choote gobi)",
    "category": "vegetable",
    "calories": 185,
    "protein": 4.26,
    "carbs": 5.09,
    "fat": 0.5,
    "icon": "spa"
  },
  {
    "id": "ifct_c013",
    "name": "Cabbage, Chinese",
    "category": "vegetable",
    "calories": 75,
    "protein": 1.58,
    "carbs": 2.36,
    "fat": 0.13,
    "icon": "spa"
  },
  {
    "id": "ifct_c014",
    "name": "Cabbage, collard greens",
    "category": "vegetable",
    "calories": 126,
    "protein": 3.63,
    "carbs": 2.79,
    "fat": 0.27,
    "icon": "spa"
  },
  {
    "id": "ifct_c015",
    "name": "Cabbage, green (Gos koora / Bandh gobi)",
    "category": "vegetable",
    "calories": 90,
    "protein": 1.36,
    "carbs": 3.25,
    "fat": 0.12,
    "icon": "spa"
  },
  {
    "id": "ifct_c016",
    "name": "Cabbage, violet (Gos koora / Bandh gobi)",
    "category": "vegetable",
    "calories": 97,
    "protein": 1.39,
    "carbs": 3.54,
    "fat": 0.21,
    "icon": "spa"
  },
  {
    "id": "ifct_c017",
    "name": "Cauliflower leaves (Go puvvu / Phul gobi patta)",
    "category": "vegetable",
    "calories": 148,
    "protein": 3.9,
    "carbs": 3.39,
    "fat": 0.42,
    "icon": "spa"
  },
  {
    "id": "ifct_c018",
    "name": "Colocasia leaves, green (Chama akulu / Arvi ka sag)",
    "category": "vegetable",
    "calories": 182,
    "protein": 3.42,
    "carbs": 3.69,
    "fat": 1.38,
    "icon": "spa"
  },
  {
    "id": "ifct_c019",
    "name": "Drumstick leaves (Mulaga akulu / Saijan patta)",
    "category": "vegetable",
    "calories": 282,
    "protein": 6.41,
    "carbs": 5.62,
    "fat": 1.64,
    "icon": "spa"
  },
  {
    "id": "ifct_c020",
    "name": "Fenugreek leaves (Menthikoora / Methi sag)",
    "category": "vegetable",
    "calories": 144,
    "protein": 3.68,
    "carbs": 2.17,
    "fat": 0.83,
    "icon": "spa"
  },
  {
    "id": "ifct_c021",
    "name": "Garden cress (Adityala akulu / Halim ka patta)",
    "category": "vegetable",
    "calories": 208,
    "protein": 5.62,
    "carbs": 4.48,
    "fat": 0.8,
    "icon": "spa"
  },
  {
    "id": "ifct_c022",
    "name": "Gogu leaves, green stem (Gongura / Pitwa)",
    "category": "vegetable",
    "calories": 152,
    "protein": 1.86,
    "carbs": 4.06,
    "fat": 1.09,
    "icon": "spa"
  },
  {
    "id": "ifct_c023",
    "name": "Gogu leaves, red stem (Gongura / Pitwa)",
    "category": "vegetable",
    "calories": 153,
    "protein": 1.85,
    "carbs": 4.24,
    "fat": 1.07,
    "icon": "spa"
  },
  {
    "id": "ifct_c024",
    "name": "Knol-Khol, leaves (Knol-khol akulu / Ganth gobi ka sag)",
    "category": "vegetable",
    "calories": 178,
    "protein": 3.12,
    "carbs": 6.16,
    "fat": 0.35,
    "icon": "spa"
  },
  {
    "id": "ifct_c025",
    "name": "Lettuce (Kavu akulu / Salad ka patta)",
    "category": "vegetable",
    "calories": 91,
    "protein": 1.54,
    "carbs": 3.01,
    "fat": 0.27,
    "icon": "spa"
  },
  {
    "id": "ifct_c026",
    "name": "Mustard leaves (Ava akulu / Sarson ka sag)",
    "category": "vegetable",
    "calories": 127,
    "protein": 3.52,
    "carbs": 2.41,
    "fat": 0.51,
    "icon": "spa"
  },
  {
    "id": "ifct_c027",
    "name": "Pak Choi leaves",
    "category": "vegetable",
    "calories": 67,
    "protein": 1.41,
    "carbs": 1.78,
    "fat": 0.25,
    "icon": "spa"
  },
  {
    "id": "ifct_c028",
    "name": "Parsley",
    "category": "vegetable",
    "calories": 305,
    "protein": 5.55,
    "carbs": 9.43,
    "fat": 1.14,
    "icon": "spa"
  },
  {
    "id": "ifct_c029",
    "name": "Ponnaganni (Ponnaganti koora / Saranthi sag)",
    "category": "vegetable",
    "calories": 213,
    "protein": 5.29,
    "carbs": 5.17,
    "fat": 0.71,
    "icon": "spa"
  },
  {
    "id": "ifct_c030",
    "name": "Pumpkin leaves, tender (Gummadi akulu / Kumhra sag)",
    "category": "vegetable",
    "calories": 185,
    "protein": 4.21,
    "carbs": 4.75,
    "fat": 0.74,
    "icon": "spa"
  },
  {
    "id": "ifct_c031",
    "name": "Radish leaves (Mullangi akulu / Muli ka sag)",
    "category": "vegetable",
    "calories": 109,
    "protein": 2.22,
    "carbs": 2.77,
    "fat": 0.51,
    "icon": "spa"
  },
  {
    "id": "ifct_c032",
    "name": "Rumex leaves",
    "category": "vegetable",
    "calories": 82,
    "protein": 1.62,
    "carbs": 2.33,
    "fat": 0.33,
    "icon": "spa"
  },
  {
    "id": "ifct_c033",
    "name": "Spinach (Palakoora / Palak)",
    "category": "vegetable",
    "calories": 102,
    "protein": 2.14,
    "carbs": 2.05,
    "fat": 0.64,
    "icon": "spa"
  },
  {
    "id": "ifct_c034",
    "name": "Tamarind leaves, tender (Chinta chiguru / , P)",
    "category": "vegetable",
    "calories": 299,
    "protein": 5.84,
    "carbs": 10.04,
    "fat": 0.49,
    "icon": "spa"
  },
  {
    "id": "ifct_d001",
    "name": "Ash gourd (Boodida gummadi / Petha)",
    "category": "vegetable",
    "calories": 73,
    "protein": 0.79,
    "carbs": 2.84,
    "fat": 0.14,
    "icon": "eco"
  },
  {
    "id": "ifct_d002",
    "name": "Bamboo shoot, tender (Veduru chiguru / Baans)",
    "category": "vegetable",
    "calories": 68,
    "protein": 1.33,
    "carbs": 1.67,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d003",
    "name": "Bean scarlet, tender (Sem)",
    "category": "vegetable",
    "calories": 179,
    "protein": 2.86,
    "carbs": 5.16,
    "fat": 0.99,
    "icon": "eco"
  },
  {
    "id": "ifct_d004",
    "name": "Bitter gourd, jagged, teeth ridges, elongate (Kakara kaya / Karela)",
    "category": "vegetable",
    "calories": 87,
    "protein": 1.44,
    "carbs": 2.82,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d005",
    "name": "Bitter gourd, jagged, teeth ridges, short (Kakara kaya / Karela)",
    "category": "vegetable",
    "calories": 79,
    "protein": 1.34,
    "carbs": 2.53,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d006",
    "name": "Bitter gourd, jagged, smooth ridges, elongate (Kakara kaya / Karela)",
    "category": "vegetable",
    "calories": 81,
    "protein": 1.61,
    "carbs": 2.29,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_d007",
    "name": "Bottle gourd, elongate, pale green (Sorrakaya / Lowki)",
    "category": "vegetable",
    "calories": 46,
    "protein": 0.53,
    "carbs": 1.68,
    "fat": 0.13,
    "icon": "eco"
  },
  {
    "id": "ifct_d008",
    "name": "Bottle gourd, round, pale green (Sorrakaya / Lowki)",
    "category": "vegetable",
    "calories": 57,
    "protein": 0.42,
    "carbs": 2.53,
    "fat": 0.12,
    "icon": "eco"
  },
  {
    "id": "ifct_d009",
    "name": "Bottle gourd, elongate, dark green (Sorrakaya / Lowki)",
    "category": "vegetable",
    "calories": 54,
    "protein": 0.49,
    "carbs": 2.25,
    "fat": 0.13,
    "icon": "eco"
  },
  {
    "id": "ifct_d010",
    "name": "Brinjal 1 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 114,
    "protein": 1.77,
    "carbs": 3.49,
    "fat": 0.39,
    "icon": "eco"
  },
  {
    "id": "ifct_d011",
    "name": "Brinjal 2 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 99,
    "protein": 1.82,
    "carbs": 2.71,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_d012",
    "name": "Brinjal 3 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 102,
    "protein": 1.36,
    "carbs": 3.38,
    "fat": 0.33,
    "icon": "eco"
  },
  {
    "id": "ifct_d013",
    "name": "Brinjal 4 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 100,
    "protein": 1.51,
    "carbs": 3.19,
    "fat": 0.31,
    "icon": "eco"
  },
  {
    "id": "ifct_d014",
    "name": "Brinjal 5 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 111,
    "protein": 1.38,
    "carbs": 4.02,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_d015",
    "name": "Brinjal 6 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 97,
    "protein": 1.46,
    "carbs": 3.29,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_d016",
    "name": "Brinjal 7 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 98,
    "protein": 1.4,
    "carbs": 3.1,
    "fat": 0.37,
    "icon": "eco"
  },
  {
    "id": "ifct_d017",
    "name": "Brinjal 8 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 117,
    "protein": 1.82,
    "carbs": 3.75,
    "fat": 0.33,
    "icon": "eco"
  },
  {
    "id": "ifct_d018",
    "name": "Brinjal 9 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 106,
    "protein": 1.47,
    "carbs": 3.52,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d019",
    "name": "Brinjal 10 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 116,
    "protein": 1.68,
    "carbs": 4.08,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_d020",
    "name": "Brinjal 11 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 105,
    "protein": 1.43,
    "carbs": 3.53,
    "fat": 0.31,
    "icon": "eco"
  },
  {
    "id": "ifct_d021",
    "name": "Brinjal 12 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 93,
    "protein": 1.6,
    "carbs": 2.73,
    "fat": 0.27,
    "icon": "eco"
  },
  {
    "id": "ifct_d022",
    "name": "Brinjal 13 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 124,
    "protein": 1.49,
    "carbs": 4.51,
    "fat": 0.31,
    "icon": "eco"
  },
  {
    "id": "ifct_d023",
    "name": "Brinjal 14 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 106,
    "protein": 1.56,
    "carbs": 3.27,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d024",
    "name": "Brinjal 15 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 114,
    "protein": 1.58,
    "carbs": 3.96,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_d025",
    "name": "Brinjal 16 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 103,
    "protein": 1.26,
    "carbs": 3.46,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_d026",
    "name": "Brinjal 17 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 91,
    "protein": 1.18,
    "carbs": 2.89,
    "fat": 0.36,
    "icon": "eco"
  },
  {
    "id": "ifct_d027",
    "name": "Brinjal 18 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 116,
    "protein": 1.47,
    "carbs": 4.1,
    "fat": 0.33,
    "icon": "eco"
  },
  {
    "id": "ifct_d028",
    "name": "Brinjal 19 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 100,
    "protein": 1.26,
    "carbs": 3.39,
    "fat": 0.31,
    "icon": "eco"
  },
  {
    "id": "ifct_d029",
    "name": "Brinjal 20 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 99,
    "protein": 1.44,
    "carbs": 3.15,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_d030",
    "name": "Brinjal 21 (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 113,
    "protein": 1.36,
    "carbs": 3.93,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d031",
    "name": "Brinjal - all varieties (Vankaya / Baingan)",
    "category": "vegetable",
    "calories": 106,
    "protein": 1.48,
    "carbs": 3.52,
    "fat": 0.32,
    "icon": "eco"
  },
  {
    "id": "ifct_d032",
    "name": "Broad beans (Pedda chikkudu / Bakla)",
    "category": "vegetable",
    "calories": 123,
    "protein": 3.85,
    "carbs": 2.11,
    "fat": 0.15,
    "icon": "eco"
  },
  {
    "id": "ifct_d033",
    "name": "Capsicum, green (Shimla mirchi / Shimla mirch)",
    "category": "vegetable",
    "calories": 68,
    "protein": 1.11,
    "carbs": 1.84,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_d034",
    "name": "Capsicum, red (Shimla mirchi / Shimla mirch)",
    "category": "vegetable",
    "calories": 83,
    "protein": 1.47,
    "carbs": 2.14,
    "fat": 0.47,
    "icon": "eco"
  },
  {
    "id": "ifct_d035",
    "name": "Capsicum, yellow (Shimla mirchi / Shimla mirch)",
    "category": "vegetable",
    "calories": 78,
    "protein": 1.35,
    "carbs": 1.95,
    "fat": 0.41,
    "icon": "eco"
  },
  {
    "id": "ifct_d036",
    "name": "Cauliflower (Go puvvu / Phul gobi)",
    "category": "vegetable",
    "calories": 96,
    "protein": 2.15,
    "carbs": 2.03,
    "fat": 0.44,
    "icon": "eco"
  },
  {
    "id": "ifct_d037",
    "name": "Celery stalk (Ajmud)",
    "category": "vegetable",
    "calories": 69,
    "protein": 0.98,
    "carbs": 2.33,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d038",
    "name": "Cho-cho-marrow (Cho-cho-marrow)",
    "category": "vegetable",
    "calories": 79,
    "protein": 0.66,
    "carbs": 3.47,
    "fat": 0.15,
    "icon": "eco"
  },
  {
    "id": "ifct_d039",
    "name": "Cluster beans (Goruchikkudu / Gaur-ki-phalli)",
    "category": "vegetable",
    "calories": 168,
    "protein": 3.55,
    "carbs": 4.91,
    "fat": 0.37,
    "icon": "eco"
  },
  {
    "id": "ifct_d040",
    "name": "Colocasia, stem, black (Chama kada / Arwi-ki-dandi)",
    "category": "vegetable",
    "calories": 100,
    "protein": 0.76,
    "carbs": 3.83,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_d041",
    "name": "Colocasia, stem, green (Chama kada / Arwi-ki-dandi)",
    "category": "vegetable",
    "calories": 81,
    "protein": 0.91,
    "carbs": 2.86,
    "fat": 0.22,
    "icon": "eco"
  },
  {
    "id": "ifct_d042",
    "name": "Corn, baby",
    "category": "vegetable",
    "calories": 306,
    "protein": 2.69,
    "carbs": 11.66,
    "fat": 1.33,
    "icon": "eco"
  },
  {
    "id": "ifct_d043",
    "name": "Cucumber, green, elongate (Dosa kaya / Kheera, Kachumbar)",
    "category": "vegetable",
    "calories": 82,
    "protein": 0.71,
    "carbs": 3.48,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_d044",
    "name": "Cucumber, green, short (Dosa kaya / Kheera, Kachumbar)",
    "category": "vegetable",
    "calories": 73,
    "protein": 0.83,
    "carbs": 2.82,
    "fat": 0.18,
    "icon": "eco"
  },
  {
    "id": "ifct_d045",
    "name": "Cucumber, orange, round (Dosa kaya / Kakadi)",
    "category": "vegetable",
    "calories": 82,
    "protein": 0.98,
    "carbs": 3.01,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d046",
    "name": "Drumstick (Mulakaada / Saijan-ki-phalli)",
    "category": "vegetable",
    "calories": 123,
    "protein": 2.62,
    "carbs": 3.76,
    "fat": 0.12,
    "icon": "eco"
  },
  {
    "id": "ifct_d047",
    "name": "Field beans, tender, broad (Chikkudu ginjalu / Sem)",
    "category": "vegetable",
    "calories": 129,
    "protein": 3.06,
    "carbs": 2.75,
    "fat": 0.64,
    "icon": "eco"
  },
  {
    "id": "ifct_d048",
    "name": "Field beans, tender, lean (Chikkudu ginjalu / Sem)",
    "category": "vegetable",
    "calories": 140,
    "protein": 3.71,
    "carbs": 2.85,
    "fat": 0.6,
    "icon": "eco"
  },
  {
    "id": "ifct_d049",
    "name": "French beans, country (Sannachikkudu / Bakla)",
    "category": "vegetable",
    "calories": 102,
    "protein": 2.49,
    "carbs": 2.68,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_d050",
    "name": "French beans, hybrid (Sannachikkudu / Bakla)",
    "category": "vegetable",
    "calories": 93,
    "protein": 2.12,
    "carbs": 2.63,
    "fat": 0.19,
    "icon": "eco"
  },
  {
    "id": "ifct_d051",
    "name": "Jack fruit, raw (Panasa / Kathal)",
    "category": "vegetable",
    "calories": 110,
    "protein": 1.98,
    "carbs": 3.48,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d052",
    "name": "Jack fruit, seeds, mature (Panasa / Kathal)",
    "category": "vegetable",
    "calories": 322,
    "protein": 5.79,
    "carbs": 11.81,
    "fat": 0.44,
    "icon": "eco"
  },
  {
    "id": "ifct_d053",
    "name": "Knol - Khol (Noolkol / Kohl-rabi)",
    "category": "vegetable",
    "calories": 67,
    "protein": 1.58,
    "carbs": 1.39,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_d054",
    "name": "Kovai, big (Donda kaya / Konduri, Kowai)",
    "category": "vegetable",
    "calories": 73,
    "protein": 1.39,
    "carbs": 2.01,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d055",
    "name": "Kovai, small (Donda kaya / Konduri, Kowai)",
    "category": "vegetable",
    "calories": 80,
    "protein": 1.22,
    "carbs": 2.41,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_d056",
    "name": "Ladies finger (Bendakaya / Bhindi)",
    "category": "vegetable",
    "calories": 115,
    "protein": 2.08,
    "carbs": 3.62,
    "fat": 0.22,
    "icon": "eco"
  },
  {
    "id": "ifct_d057",
    "name": "Mango, green, raw (Mamidikaya / Katcha Aam)",
    "category": "vegetable",
    "calories": 205,
    "protein": 0.69,
    "carbs": 10.59,
    "fat": 0.08,
    "icon": "eco"
  },
  {
    "id": "ifct_d058",
    "name": "Onion, stalk (Ulli kadalu / Pyaz)",
    "category": "vegetable",
    "calories": 107,
    "protein": 2.07,
    "carbs": 2.99,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_d059",
    "name": "Papaya, raw (Boppayi kaya / Katcha pepita)",
    "category": "vegetable",
    "calories": 100,
    "protein": 0.5,
    "carbs": 4.4,
    "fat": 0.23,
    "icon": "eco"
  },
  {
    "id": "ifct_d060",
    "name": "Parwar (Kommu potla / Parwal)",
    "category": "vegetable",
    "calories": 101,
    "protein": 1.4,
    "carbs": 3.54,
    "fat": 0.3,
    "icon": "eco"
  },
  {
    "id": "ifct_d061",
    "name": "Peas, fresh (Batani / Matar)",
    "category": "vegetable",
    "calories": 340,
    "protein": 7.25,
    "carbs": 11.88,
    "fat": 0.13,
    "icon": "eco"
  },
  {
    "id": "ifct_d062",
    "name": "Plantain, flower (Arati puvvu / Kele-ka phool)",
    "category": "vegetable",
    "calories": 89,
    "protein": 1.47,
    "carbs": 2.15,
    "fat": 0.63,
    "icon": "eco"
  },
  {
    "id": "ifct_d063",
    "name": "Plantain, green (Arati kayi / Kele (hara))",
    "category": "vegetable",
    "calories": 334,
    "protein": 1.18,
    "carbs": 17.58,
    "fat": 0.23,
    "icon": "eco"
  },
  {
    "id": "ifct_d064",
    "name": "Plantain, stem (Arati doota / Kele-ka-tana)",
    "category": "vegetable",
    "calories": 165,
    "protein": 0.35,
    "carbs": 8.64,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_d065",
    "name": "Pumpkin, green, cylindrical (Gummadi kaya / Kaddu)",
    "category": "vegetable",
    "calories": 103,
    "protein": 0.87,
    "carbs": 4.22,
    "fat": 0.18,
    "icon": "eco"
  },
  {
    "id": "ifct_d066",
    "name": "Pumpkin, orange, round (Gummadi / Kaddu)",
    "category": "vegetable",
    "calories": 97,
    "protein": 0.84,
    "carbs": 4,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_d067",
    "name": "Red gram, tender, fresh (Pacchi Kandulu / Arhar ki fali)",
    "category": "vegetable",
    "calories": 520,
    "protein": 8.09,
    "carbs": 19.46,
    "fat": 0.92,
    "icon": "eco"
  },
  {
    "id": "ifct_d068",
    "name": "Ridge gourd (Beera kaya / Torai)",
    "category": "vegetable",
    "calories": 55,
    "protein": 0.91,
    "carbs": 1.72,
    "fat": 0.14,
    "icon": "eco"
  },
  {
    "id": "ifct_d069",
    "name": "Ridge gourd, smooth skin (Beera kaya / Torai)",
    "category": "vegetable",
    "calories": 64,
    "protein": 0.98,
    "carbs": 2.24,
    "fat": 0.13,
    "icon": "eco"
  },
  {
    "id": "ifct_d070",
    "name": "Snake gourd, long, pale green (Potla kaya / Chachinda)",
    "category": "vegetable",
    "calories": 52,
    "protein": 0.98,
    "carbs": 1.27,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_d071",
    "name": "Snake gourd, long, dark green (Potla kaya / Chachinda)",
    "category": "vegetable",
    "calories": 50,
    "protein": 0.89,
    "carbs": 1.23,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_d072",
    "name": "Snake gourd, short (Potla kaya / Chachinda)",
    "category": "vegetable",
    "calories": 61,
    "protein": 0.54,
    "carbs": 2.15,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_d073",
    "name": "Tinda, tender (Tinda)",
    "category": "vegetable",
    "calories": 58,
    "protein": 1.02,
    "carbs": 1.9,
    "fat": 0.17,
    "icon": "eco"
  },
  {
    "id": "ifct_d074",
    "name": "Tomato, green (Ramamulagakaya / Tamator)",
    "category": "vegetable",
    "calories": 87,
    "protein": 1.12,
    "carbs": 3.18,
    "fat": 0.27,
    "icon": "eco"
  },
  {
    "id": "ifct_d075",
    "name": "Tomato, ripe, hybrid (Ramamulagakaya / Tamator)",
    "category": "vegetable",
    "calories": 79,
    "protein": 0.76,
    "carbs": 3.2,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_d076",
    "name": "Tomato, ripe, local (Ramamulagakaya / Tamator)",
    "category": "vegetable",
    "calories": 82,
    "protein": 0.9,
    "carbs": 2.71,
    "fat": 0.47,
    "icon": "eco"
  },
  {
    "id": "ifct_d077",
    "name": "Zucchini, green (Sabed kaddu)",
    "category": "vegetable",
    "calories": 84,
    "protein": 1.1,
    "carbs": 2.33,
    "fat": 0.51,
    "icon": "eco"
  },
  {
    "id": "ifct_d078",
    "name": "Zucchini, yellow (Sabed kaddu)",
    "category": "vegetable",
    "calories": 79,
    "protein": 1.31,
    "carbs": 2.2,
    "fat": 0.44,
    "icon": "eco"
  },
  {
    "id": "ifct_e001",
    "name": "Apple, big (Sepu/Sema regu / Sev)",
    "category": "vegetable",
    "calories": 261,
    "protein": 0.29,
    "carbs": 13.11,
    "fat": 0.64,
    "icon": "eco"
  },
  {
    "id": "ifct_e002",
    "name": "Apple, green (Sepu/Sema regu / Sev)",
    "category": "vegetable",
    "calories": 214,
    "protein": 0.46,
    "carbs": 10.65,
    "fat": 0.5,
    "icon": "eco"
  },
  {
    "id": "ifct_e003",
    "name": "Apple, small (Sepu/Sema regu / Sev)",
    "category": "vegetable",
    "calories": 267,
    "protein": 0.31,
    "carbs": 13.95,
    "fat": 0.53,
    "icon": "eco"
  },
  {
    "id": "ifct_e004",
    "name": "Apple, small, Kashmir (Sepu/Sema regu / Sev)",
    "category": "vegetable",
    "calories": 269,
    "protein": 0.27,
    "carbs": 13.99,
    "fat": 0.6,
    "icon": "eco"
  },
  {
    "id": "ifct_e005",
    "name": "Apricot, dried (Seema Badam/ Jallaru Pandu / Khoomani)",
    "category": "vegetable",
    "calories": 1321,
    "protein": 3.17,
    "carbs": 72.63,
    "fat": 0.74,
    "icon": "eco"
  },
  {
    "id": "ifct_e006",
    "name": "Apricot, processed (Seema Badam/ Jallaru Pandu / Khoomani)",
    "category": "vegetable",
    "calories": 236,
    "protein": 1.47,
    "carbs": 10.93,
    "fat": 0.64,
    "icon": "eco"
  },
  {
    "id": "ifct_e007",
    "name": "Avocado fruit (Makhanphal)",
    "category": "vegetable",
    "calories": 604,
    "protein": 2.95,
    "carbs": 1.75,
    "fat": 13.86,
    "icon": "eco"
  },
  {
    "id": "ifct_e008",
    "name": "Bael fruit (Marendu pandu / Bel)",
    "category": "vegetable",
    "calories": 569,
    "protein": 2.63,
    "carbs": 28.21,
    "fat": 0.57,
    "icon": "eco"
  },
  {
    "id": "ifct_e009",
    "name": "Banana, ripe, montham (Arati pandu / Kela)",
    "category": "vegetable",
    "calories": 463,
    "protein": 1.25,
    "carbs": 24.95,
    "fat": 0.32,
    "icon": "eco"
  },
  {
    "id": "ifct_e010",
    "name": "Banana, ripe, poovam (Arati pandu / Kela)",
    "category": "vegetable",
    "calories": 445,
    "protein": 1.49,
    "carbs": 23.41,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e011",
    "name": "Banana, ripe, red (Arati pandu / Kela)",
    "category": "vegetable",
    "calories": 467,
    "protein": 1.29,
    "carbs": 25.21,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_e012",
    "name": "Banana, ripe, robusta (Arati pandu / Kela)",
    "category": "vegetable",
    "calories": 440,
    "protein": 1.23,
    "carbs": 23.63,
    "fat": 0.33,
    "icon": "eco"
  },
  {
    "id": "ifct_e013",
    "name": "Black berry (Neredupandu / Kala Jamun)",
    "category": "vegetable",
    "calories": 227,
    "protein": 0.92,
    "carbs": 10.64,
    "fat": 0.63,
    "icon": "eco"
  },
  {
    "id": "ifct_e014",
    "name": "Cherries, red (Cherri pandu / Gilas)",
    "category": "vegetable",
    "calories": 250,
    "protein": 1.49,
    "carbs": 11.87,
    "fat": 0.46,
    "icon": "eco"
  },
  {
    "id": "ifct_e015",
    "name": "Currants, black (Nalla Kishmish / Munakka)",
    "category": "vegetable",
    "calories": 227,
    "protein": 1.51,
    "carbs": 9.93,
    "fat": 0.53,
    "icon": "eco"
  },
  {
    "id": "ifct_e016",
    "name": "Custard apple (Sitaphalam / Sharifa)",
    "category": "vegetable",
    "calories": 414,
    "protein": 1.62,
    "carbs": 20.38,
    "fat": 0.67,
    "icon": "eco"
  },
  {
    "id": "ifct_e017",
    "name": "Dates, dry, pale brown (Khajoora pandu / Chuhara)",
    "category": "vegetable",
    "calories": 1340,
    "protein": 2.45,
    "carbs": 74.91,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e018",
    "name": "Dates, dry, dark brown (Khajoora pandu / Khajur)",
    "category": "vegetable",
    "calories": 1301,
    "protein": 2.38,
    "carbs": 72.67,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e019",
    "name": "Dates, processed (Khajoora pandu / Khajur)",
    "category": "vegetable",
    "calories": 1197,
    "protein": 1.18,
    "carbs": 67.95,
    "fat": 0.41,
    "icon": "eco"
  },
  {
    "id": "ifct_e020",
    "name": "Fig (Atti pandu / Anjeer)",
    "category": "vegetable",
    "calories": 341,
    "protein": 2.03,
    "carbs": 16.28,
    "fat": 0.37,
    "icon": "eco"
  },
  {
    "id": "ifct_e021",
    "name": "Goosberry (Usirikaya / Amla)",
    "category": "vegetable",
    "calories": 99,
    "protein": 0.34,
    "carbs": 4.39,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e022",
    "name": "Grapes, seeded, round, black (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 254,
    "protein": 0.76,
    "carbs": 13.23,
    "fat": 0.32,
    "icon": "eco"
  },
  {
    "id": "ifct_e023",
    "name": "Grapes, seeded, round, green (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 235,
    "protein": 0.77,
    "carbs": 12.19,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_e024",
    "name": "Grapes, seeded, round, red (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 244,
    "protein": 0.95,
    "carbs": 12.55,
    "fat": 0.29,
    "icon": "eco"
  },
  {
    "id": "ifct_e025",
    "name": "Grapes, seedless, oval, black (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 395,
    "protein": 1.41,
    "carbs": 20.48,
    "fat": 0.46,
    "icon": "eco"
  },
  {
    "id": "ifct_e026",
    "name": "Grapes, seedless, round, green (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 224,
    "protein": 0.62,
    "carbs": 11.81,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_e027",
    "name": "Grapes, seedless, round, black (Draksha padu / Angoor)",
    "category": "vegetable",
    "calories": 374,
    "protein": 1.24,
    "carbs": 19.86,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e028",
    "name": "Guava, white flesh (Jama pandu / Amrud)",
    "category": "vegetable",
    "calories": 135,
    "protein": 1.44,
    "carbs": 5.13,
    "fat": 0.32,
    "icon": "eco"
  },
  {
    "id": "ifct_e029",
    "name": "Guava, pink flesh (Jama pandu / Amrud)",
    "category": "vegetable",
    "calories": 195,
    "protein": 1.19,
    "carbs": 9.14,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_e030",
    "name": "Jack fruit, ripe (Panasa / Kathal)",
    "category": "vegetable",
    "calories": 302,
    "protein": 2.74,
    "carbs": 14.01,
    "fat": 0.15,
    "icon": "eco"
  },
  {
    "id": "ifct_e031",
    "name": "Jambu fruit, ripe (Neredupandu / Jamun)",
    "category": "vegetable",
    "calories": 235,
    "protein": 0.82,
    "carbs": 12.3,
    "fat": 0.17,
    "icon": "eco"
  },
  {
    "id": "ifct_e032",
    "name": "Karonda fruit (Kalive / Balalak, dindimi)",
    "category": "vegetable",
    "calories": 141,
    "protein": 1.15,
    "carbs": 2.87,
    "fat": 1.67,
    "icon": "eco"
  },
  {
    "id": "ifct_e033",
    "name": "Lemon, juice (Nimapandu / Nimbhu)",
    "category": "vegetable",
    "calories": 153,
    "protein": 0.41,
    "carbs": 0,
    "fat": 0.75,
    "icon": "eco"
  },
  {
    "id": "ifct_e034",
    "name": "Lime, sweet, pulp (Gaja nimma pandu / Mosambi)",
    "category": "vegetable",
    "calories": 114,
    "protein": 0.76,
    "carbs": 5.18,
    "fat": 0.2,
    "icon": "eco"
  },
  {
    "id": "ifct_e035",
    "name": "Litchi (Lichi / Lichi)",
    "category": "vegetable",
    "calories": 225,
    "protein": 0.99,
    "carbs": 11.41,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_e036",
    "name": "Mango, ripe, banganapalli (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 175,
    "protein": 0.54,
    "carbs": 8.18,
    "fat": 0.55,
    "icon": "eco"
  },
  {
    "id": "ifct_e037",
    "name": "Mango, ripe, gulabkhas (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 209,
    "protein": 0.52,
    "carbs": 10.32,
    "fat": 0.53,
    "icon": "eco"
  },
  {
    "id": "ifct_e038",
    "name": "Mango, ripe, himsagar (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 187,
    "protein": 0.46,
    "carbs": 9.03,
    "fat": 0.54,
    "icon": "eco"
  },
  {
    "id": "ifct_e039",
    "name": "Mango, ripe, kesar (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 231,
    "protein": 0.54,
    "carbs": 11.36,
    "fat": 0.57,
    "icon": "eco"
  },
  {
    "id": "ifct_e040",
    "name": "Mango, ripe, neelam (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 178,
    "protein": 0.68,
    "carbs": 8.21,
    "fat": 0.55,
    "icon": "eco"
  },
  {
    "id": "ifct_e041",
    "name": "Mango, ripe, paheri (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 188,
    "protein": 0.68,
    "carbs": 8.67,
    "fat": 0.58,
    "icon": "eco"
  },
  {
    "id": "ifct_e042",
    "name": "Mango, ripe, totapari (Mamidi pandu / Aam (paka))",
    "category": "vegetable",
    "calories": 248,
    "protein": 0.41,
    "carbs": 12.75,
    "fat": 0.49,
    "icon": "eco"
  },
  {
    "id": "ifct_e043",
    "name": "Mangosteen (Mangustan)",
    "category": "vegetable",
    "calories": 219,
    "protein": 0.63,
    "carbs": 11.41,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_e044",
    "name": "Manila tamarind (Seema chintakaya / Ganga imli/ Jangal jalebi)",
    "category": "vegetable",
    "calories": 342,
    "protein": 3.56,
    "carbs": 13.54,
    "fat": 1.14,
    "icon": "eco"
  },
  {
    "id": "ifct_e045",
    "name": "Musk melon, orange flesh (Kharbooja / Kharbooja)",
    "category": "vegetable",
    "calories": 97,
    "protein": 0.42,
    "carbs": 4.24,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e046",
    "name": "Musk melon, yellow flesh (Kharbooja / Kharbooja)",
    "category": "vegetable",
    "calories": 116,
    "protein": 0.53,
    "carbs": 5.4,
    "fat": 0.26,
    "icon": "eco"
  },
  {
    "id": "ifct_e047",
    "name": "Orange, pulp (Kamala padu / Santra)",
    "category": "vegetable",
    "calories": 156,
    "protein": 0.7,
    "carbs": 7.92,
    "fat": 0.13,
    "icon": "eco"
  },
  {
    "id": "ifct_e048",
    "name": "Palm fruit, tender (Thati munjalu / Tar)",
    "category": "vegetable",
    "calories": 101,
    "protein": 0.5,
    "carbs": 4.92,
    "fat": 0.12,
    "icon": "eco"
  },
  {
    "id": "ifct_e049",
    "name": "Papaya, ripe (Boppayi pandu / Papita)",
    "category": "vegetable",
    "calories": 100,
    "protein": 0.42,
    "carbs": 4.61,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e050",
    "name": "Peach (Aroo)",
    "category": "vegetable",
    "calories": 168,
    "protein": 0.86,
    "carbs": 7.82,
    "fat": 0.37,
    "icon": "eco"
  },
  {
    "id": "ifct_e051",
    "name": "Pear (Berikaya / Nashpati)",
    "category": "vegetable",
    "calories": 157,
    "protein": 0.36,
    "carbs": 8.09,
    "fat": 0.27,
    "icon": "eco"
  },
  {
    "id": "ifct_e052",
    "name": "Phalsa (Falsa pandu / Falsa)",
    "category": "vegetable",
    "calories": 299,
    "protein": 1.66,
    "carbs": 15.09,
    "fat": 0.14,
    "icon": "eco"
  },
  {
    "id": "ifct_e053",
    "name": "Pineapple (Anasa pandu / Ananas)",
    "category": "vegetable",
    "calories": 180,
    "protein": 0.52,
    "carbs": 9.42,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e054",
    "name": "Plum (Alapagoda / Alubokhara)",
    "category": "vegetable",
    "calories": 238,
    "protein": 0.64,
    "carbs": 12.1,
    "fat": 0.4,
    "icon": "eco"
  },
  {
    "id": "ifct_e055",
    "name": "Pomegranate, maroon seeds (Danimma pandu / Anar)",
    "category": "vegetable",
    "calories": 229,
    "protein": 1.33,
    "carbs": 11.58,
    "fat": 0.15,
    "icon": "eco"
  },
  {
    "id": "ifct_e056",
    "name": "Pummelo (Pampara panasa / Chakotra)",
    "category": "vegetable",
    "calories": 210,
    "protein": 0.68,
    "carbs": 10.64,
    "fat": 0.42,
    "icon": "eco"
  },
  {
    "id": "ifct_e057",
    "name": "Raisins, dried, black (Endu draksha / Kishmish)",
    "category": "vegetable",
    "calories": 1279,
    "protein": 2.57,
    "carbs": 71.29,
    "fat": 0.34,
    "icon": "eco"
  },
  {
    "id": "ifct_e058",
    "name": "Raisins, dried, golden (Endu draksha / Kishmish)",
    "category": "vegetable",
    "calories": 1241,
    "protein": 2.76,
    "carbs": 68.79,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_e059",
    "name": "Rambutan (Rambutan)",
    "category": "vegetable",
    "calories": 306,
    "protein": 0.68,
    "carbs": 16.84,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e060",
    "name": "Sapota (Sapota / Chiku)",
    "category": "vegetable",
    "calories": 307,
    "protein": 0.92,
    "carbs": 13.9,
    "fat": 1.26,
    "icon": "eco"
  },
  {
    "id": "ifct_e061",
    "name": "Soursop (Lakshamana phalamu / Shul-ram fal)",
    "category": "vegetable",
    "calories": 260,
    "protein": 0.74,
    "carbs": 11.94,
    "fat": 0.94,
    "icon": "eco"
  },
  {
    "id": "ifct_e062",
    "name": "Star fruit (Kazmal/Kamrakh)",
    "category": "vegetable",
    "calories": 110,
    "protein": 0.79,
    "carbs": 4.51,
    "fat": 0.39,
    "icon": "eco"
  },
  {
    "id": "ifct_e063",
    "name": "Strawberry",
    "category": "vegetable",
    "calories": 103,
    "protein": 0.97,
    "carbs": 3.4,
    "fat": 0.56,
    "icon": "eco"
  },
  {
    "id": "ifct_e064",
    "name": "Tamarind, pulp (Chintha pandu / Imli)",
    "category": "vegetable",
    "calories": 1207,
    "protein": 2.92,
    "carbs": 67.35,
    "fat": 0.15,
    "icon": "eco"
  },
  {
    "id": "ifct_e065",
    "name": "Water melon, dark green (sugar baby) (Puchakaya / Tarbuj)",
    "category": "vegetable",
    "calories": 85,
    "protein": 0.6,
    "carbs": 3.86,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e066",
    "name": "Water melon, pale green (Puchakaya / Tarbuj)",
    "category": "vegetable",
    "calories": 70,
    "protein": 0.59,
    "carbs": 3.02,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_e067",
    "name": "Wood apple (Velega pandu / Kaith)",
    "category": "vegetable",
    "calories": 327,
    "protein": 3.14,
    "carbs": 7.52,
    "fat": 3.62,
    "icon": "eco"
  },
  {
    "id": "ifct_e068",
    "name": "Zizyphus (Regu pandu / Ber)",
    "category": "vegetable",
    "calories": 204,
    "protein": 1.34,
    "carbs": 9.4,
    "fat": 0.35,
    "icon": "eco"
  },
  {
    "id": "ifct_f001",
    "name": "Beetroot (Beet root / Chukandar)",
    "category": "vegetable",
    "calories": 149,
    "protein": 1.95,
    "carbs": 6.18,
    "fat": 0.14,
    "icon": "lens"
  },
  {
    "id": "ifct_f002",
    "name": "Carrot, orange (Gajjara gadda / Gajar)",
    "category": "vegetable",
    "calories": 139,
    "protein": 0.95,
    "carbs": 5.55,
    "fat": 0.47,
    "icon": "lens"
  },
  {
    "id": "ifct_f003",
    "name": "Carrot, red (Gajjara gadda / Gajar)",
    "category": "vegetable",
    "calories": 160,
    "protein": 1.04,
    "carbs": 6.71,
    "fat": 0.47,
    "icon": "lens"
  },
  {
    "id": "ifct_f004",
    "name": "Colocasia (Chama dumpa / Arwi)",
    "category": "vegetable",
    "calories": 372,
    "protein": 3.31,
    "carbs": 17.85,
    "fat": 0.17,
    "icon": "lens"
  },
  {
    "id": "ifct_f005",
    "name": "Lotus root (Thamara kada / Kamal gatta, Kamal kakdi)",
    "category": "vegetable",
    "calories": 332,
    "protein": 1.94,
    "carbs": 14.67,
    "fat": 0.93,
    "icon": "lens"
  },
  {
    "id": "ifct_f006",
    "name": "Potato, brown skin, big (Bangala dumpa / Alu)",
    "category": "vegetable",
    "calories": 292,
    "protein": 1.54,
    "carbs": 14.89,
    "fat": 0.23,
    "icon": "lens"
  },
  {
    "id": "ifct_f007",
    "name": "Potato, brown skin, small (Bangala dumpa / Alu)",
    "category": "vegetable",
    "calories": 255,
    "protein": 1.35,
    "carbs": 12.9,
    "fat": 0.22,
    "icon": "lens"
  },
  {
    "id": "ifct_f008",
    "name": "Potato, red skin (Bangala dumpa / Alu)",
    "category": "vegetable",
    "calories": 306,
    "protein": 1.83,
    "carbs": 15.43,
    "fat": 0.22,
    "icon": "lens"
  },
  {
    "id": "ifct_f009",
    "name": "Radish, elongate, red skin (Mullangi / Muli)",
    "category": "vegetable",
    "calories": 134,
    "protein": 0.67,
    "carbs": 6.71,
    "fat": 0.13,
    "icon": "lens"
  },
  {
    "id": "ifct_f010",
    "name": "Radish, elongate, white skin (Mullangi / Muli)",
    "category": "vegetable",
    "calories": 135,
    "protein": 0.77,
    "carbs": 6.56,
    "fat": 0.15,
    "icon": "lens"
  },
  {
    "id": "ifct_f011",
    "name": "Radish, round, red skin (Mullangi / Muli)",
    "category": "vegetable",
    "calories": 130,
    "protein": 0.89,
    "carbs": 6.07,
    "fat": 0.16,
    "icon": "lens"
  },
  {
    "id": "ifct_f012",
    "name": "Radish, round, white skin (Mullangi / Muli)",
    "category": "vegetable",
    "calories": 129,
    "protein": 0.8,
    "carbs": 6.13,
    "fat": 0.14,
    "icon": "lens"
  },
  {
    "id": "ifct_f013",
    "name": "Sweet potato, brown skin (Chilagada dumpa / Shakarkand)",
    "category": "vegetable",
    "calories": 456,
    "protein": 1.33,
    "carbs": 24.25,
    "fat": 0.26,
    "icon": "lens"
  },
  {
    "id": "ifct_f014",
    "name": "Sweet potato, pink skin (Chilagada dumpa / Shakarkand)",
    "category": "vegetable",
    "calories": 452,
    "protein": 1.27,
    "carbs": 23.93,
    "fat": 0.33,
    "icon": "lens"
  },
  {
    "id": "ifct_f015",
    "name": "Tapioca (Krrapendalamu / Simla alu)",
    "category": "vegetable",
    "calories": 334,
    "protein": 1.03,
    "carbs": 17.81,
    "fat": 0.2,
    "icon": "lens"
  },
  {
    "id": "ifct_f016",
    "name": "Water Chestnut (Kubyakam / , Mar)",
    "category": "vegetable",
    "calories": 400,
    "protein": 0.86,
    "carbs": 21.46,
    "fat": 0.37,
    "icon": "lens"
  },
  {
    "id": "ifct_f017",
    "name": "Yam, elephant (Kandha dumpa / Zimikandha)",
    "category": "vegetable",
    "calories": 353,
    "protein": 2.56,
    "carbs": 17.46,
    "fat": 0.14,
    "icon": "lens"
  },
  {
    "id": "ifct_f018",
    "name": "Yam, ordinary (Durdakandagadda / Sooran)",
    "category": "vegetable",
    "calories": 349,
    "protein": 2.18,
    "carbs": 17.65,
    "fat": 0.17,
    "icon": "lens"
  },
  {
    "id": "ifct_f019",
    "name": "Yam, wild (Chedu paddu dumpa / Suaralu)",
    "category": "vegetable",
    "calories": 430,
    "protein": 3.07,
    "carbs": 20.95,
    "fat": 0.3,
    "icon": "lens"
  },
  {
    "id": "ifct_g001",
    "name": "Chillies, green-1 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 191,
    "protein": 2.62,
    "carbs": 6.32,
    "fat": 0.73,
    "icon": "eco"
  },
  {
    "id": "ifct_g002",
    "name": "Chillies, green-2 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 167,
    "protein": 2.28,
    "carbs": 5.27,
    "fat": 0.75,
    "icon": "eco"
  },
  {
    "id": "ifct_g003",
    "name": "Chillies, green-3 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 169,
    "protein": 2.38,
    "carbs": 5.23,
    "fat": 0.75,
    "icon": "eco"
  },
  {
    "id": "ifct_g004",
    "name": "Chillies, green-4 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 190,
    "protein": 2.33,
    "carbs": 6.63,
    "fat": 0.74,
    "icon": "eco"
  },
  {
    "id": "ifct_g005",
    "name": "Chillies, green-5 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 180,
    "protein": 2.01,
    "carbs": 6.64,
    "fat": 0.65,
    "icon": "eco"
  },
  {
    "id": "ifct_g006",
    "name": "Chillies, green-6 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 175,
    "protein": 3.01,
    "carbs": 5.31,
    "fat": 0.64,
    "icon": "eco"
  },
  {
    "id": "ifct_g007",
    "name": "Chillies, green-7 (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 163,
    "protein": 2.12,
    "carbs": 5.61,
    "fat": 0.6,
    "icon": "eco"
  },
  {
    "id": "ifct_g008",
    "name": "Chillies, green - all varieties (Pacchi Mirapakaya / Hara Mirchi)",
    "category": "vegetable",
    "calories": 177,
    "protein": 2.36,
    "carbs": 5.86,
    "fat": 0.72,
    "icon": "eco"
  },
  {
    "id": "ifct_g009",
    "name": "Coriander leaves (Kothimiri / Hara dhania)",
    "category": "vegetable",
    "calories": 130,
    "protein": 3.52,
    "carbs": 1.93,
    "fat": 0.7,
    "icon": "eco"
  },
  {
    "id": "ifct_g010",
    "name": "Curry leaves (Karivepaku / Gandhela)",
    "category": "vegetable",
    "calories": 266,
    "protein": 7.41,
    "carbs": 4.51,
    "fat": 1.06,
    "icon": "eco"
  },
  {
    "id": "ifct_g011",
    "name": "Garlic, big cloves (Vellulli / Lehsan)",
    "category": "vegetable",
    "calories": 518,
    "protein": 6.92,
    "carbs": 21.93,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_g012",
    "name": "Garlic, small cloves (Vellulli / Lehsan)",
    "category": "vegetable",
    "calories": 514,
    "protein": 6.75,
    "carbs": 21.84,
    "fat": 0.14,
    "icon": "eco"
  },
  {
    "id": "ifct_g013",
    "name": "Garlic, single clove, Kashmir (Vellulli / Lehsan)",
    "category": "vegetable",
    "calories": 523,
    "protein": 6.12,
    "carbs": 23.46,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_g014",
    "name": "Ginger, fresh (Allam / Adrak)",
    "category": "vegetable",
    "calories": 230,
    "protein": 2.22,
    "carbs": 8.97,
    "fat": 0.85,
    "icon": "eco"
  },
  {
    "id": "ifct_g015",
    "name": "Mango ginger (Mamidiallam / Aam adhrak)",
    "category": "vegetable",
    "calories": 177,
    "protein": 1.45,
    "carbs": 6.98,
    "fat": 0.7,
    "icon": "eco"
  },
  {
    "id": "ifct_g016",
    "name": "Mint leaves (Pudina / Pudina)",
    "category": "vegetable",
    "calories": 155,
    "protein": 4.66,
    "carbs": 2.39,
    "fat": 0.65,
    "icon": "eco"
  },
  {
    "id": "ifct_g017",
    "name": "Onion, big (Neerulli/Ullipaya / Pyaz)",
    "category": "vegetable",
    "calories": 201,
    "protein": 1.5,
    "carbs": 9.56,
    "fat": 0.24,
    "icon": "eco"
  },
  {
    "id": "ifct_g018",
    "name": "Onion, small (Chinna ullipaya / Pyaaz Kali)",
    "category": "vegetable",
    "calories": 237,
    "protein": 1.82,
    "carbs": 11.58,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_g019",
    "name": "Asafoetida (Inguva / Hing)",
    "category": "vegetable",
    "calories": 1387,
    "protein": 6.34,
    "carbs": 71.95,
    "fat": 1.26,
    "icon": "eco"
  },
  {
    "id": "ifct_g020",
    "name": "Cardamom, green (Elakkai / Elaychi)",
    "category": "vegetable",
    "calories": 1067,
    "protein": 8.1,
    "carbs": 47.76,
    "fat": 2.6,
    "icon": "eco"
  },
  {
    "id": "ifct_g021",
    "name": "Cardamom, black (Elakkai / Badi elaychi)",
    "category": "vegetable",
    "calories": 1132,
    "protein": 6.69,
    "carbs": 52.53,
    "fat": 2.8,
    "icon": "eco"
  },
  {
    "id": "ifct_g022",
    "name": "Chillies, red (Mirapakaya / Mirchi)",
    "category": "vegetable",
    "calories": 990,
    "protein": 12.69,
    "carbs": 29.46,
    "fat": 6.4,
    "icon": "eco"
  },
  {
    "id": "ifct_g023",
    "name": "Cloves (Lavangu / Lavang)",
    "category": "vegetable",
    "calories": 781,
    "protein": 5.86,
    "carbs": 18.73,
    "fat": 8.41,
    "icon": "eco"
  },
  {
    "id": "ifct_g024",
    "name": "Coriander seeds (Dhaniyalu / Dhania)",
    "category": "vegetable",
    "calories": 1125,
    "protein": 10.66,
    "carbs": 12.98,
    "fat": 17.47,
    "icon": "eco"
  },
  {
    "id": "ifct_g025",
    "name": "Cumin seeds (Jeelakarra / Jira)",
    "category": "vegetable",
    "calories": 1274,
    "protein": 13.91,
    "carbs": 22.62,
    "fat": 16.64,
    "icon": "eco"
  },
  {
    "id": "ifct_g026",
    "name": "Fenugreek seeds (Menthulu / Methi)",
    "category": "vegetable",
    "calories": 983,
    "protein": 25.41,
    "carbs": 10.57,
    "fat": 5.72,
    "icon": "eco"
  },
  {
    "id": "ifct_g027",
    "name": "Mace (Japathri / Avithri)",
    "category": "vegetable",
    "calories": 1488,
    "protein": 6.24,
    "carbs": 26.51,
    "fat": 24.41,
    "icon": "eco"
  },
  {
    "id": "ifct_g028",
    "name": "Nutmeg (Jajikaya / Jaiphal)",
    "category": "vegetable",
    "calories": 1940,
    "protein": 6.3,
    "carbs": 27.64,
    "fat": 36.52,
    "icon": "eco"
  },
  {
    "id": "ifct_g029",
    "name": "Omum (Vamu / Ajwan)",
    "category": "vegetable",
    "calories": 1495,
    "protein": 15.89,
    "carbs": 24.53,
    "fat": 21.11,
    "icon": "eco"
  },
  {
    "id": "ifct_g030",
    "name": "Pippali (Pippallu / Pipli)",
    "category": "vegetable",
    "calories": 906,
    "protein": 10.53,
    "carbs": 35.7,
    "fat": 2.27,
    "icon": "eco"
  },
  {
    "id": "ifct_g031",
    "name": "Pepper, black (Mirayalu / Kalimirchi)",
    "category": "vegetable",
    "calories": 910,
    "protein": 10.12,
    "carbs": 36.22,
    "fat": 2.74,
    "icon": "eco"
  },
  {
    "id": "ifct_g032",
    "name": "Poppy seeds (Gasagasalu / Postdana)",
    "category": "vegetable",
    "calories": 1768,
    "protein": 20.31,
    "carbs": 12.37,
    "fat": 30.38,
    "icon": "eco"
  },
  {
    "id": "ifct_g033",
    "name": "Turmeric powder (Pasupu / Haldi)",
    "category": "vegetable",
    "calories": 1174,
    "protein": 7.66,
    "carbs": 49.22,
    "fat": 5.03,
    "icon": "eco"
  },
  {
    "id": "ifct_h001",
    "name": "Almond (Badam Pappu / Badam)",
    "category": "vegetable",
    "calories": 2549,
    "protein": 18.41,
    "carbs": 3.04,
    "fat": 58.49,
    "icon": "grain"
  },
  {
    "id": "ifct_h002",
    "name": "Arecanut, dried, brown (Vakka / Supari)",
    "category": "vegetable",
    "calories": 1467,
    "protein": 5.78,
    "carbs": 70.42,
    "fat": 4.35,
    "icon": "grain"
  },
  {
    "id": "ifct_h003",
    "name": "Arecanut, dried, red color (Vakka / Supari)",
    "category": "vegetable",
    "calories": 1477,
    "protein": 6.46,
    "carbs": 70.27,
    "fat": 4.46,
    "icon": "grain"
  },
  {
    "id": "ifct_h004",
    "name": "Arecanut, fresh (Vakka / Supari)",
    "category": "vegetable",
    "calories": 1024,
    "protein": 2.73,
    "carbs": 45,
    "fat": 5.51,
    "icon": "grain"
  },
  {
    "id": "ifct_h005",
    "name": "Cashew nut (Jeedi pappu / Kaju)",
    "category": "vegetable",
    "calories": 2438,
    "protein": 18.78,
    "carbs": 25.46,
    "fat": 45.2,
    "icon": "grain"
  },
  {
    "id": "ifct_h006",
    "name": "Coconut, kernel, dry (Endu Kobbari / Nariyal)",
    "category": "vegetable",
    "calories": 2611,
    "protein": 7.27,
    "carbs": 8.01,
    "fat": 63.26,
    "icon": "grain"
  },
  {
    "id": "ifct_h007",
    "name": "Coconut, kernel, fresh (Kobbari / Nariyal)",
    "category": "vegetable",
    "calories": 1711,
    "protein": 3.84,
    "carbs": 6.3,
    "fat": 41.38,
    "icon": "grain"
  },
  {
    "id": "ifct_h008",
    "name": "Garden cress, seeds (Adityala / Halim)",
    "category": "vegetable",
    "calories": 1863,
    "protein": 23.36,
    "carbs": 33.66,
    "fat": 23.74,
    "icon": "grain"
  },
  {
    "id": "ifct_h009",
    "name": "Gingelly seeds, black (Nuvvulu / Til)",
    "category": "vegetable",
    "calories": 2124,
    "protein": 19.17,
    "carbs": 10.29,
    "fat": 43.1,
    "icon": "grain"
  },
  {
    "id": "ifct_h010",
    "name": "Gingelly seeds, brown (Nuvvulu / Til)",
    "category": "vegetable",
    "calories": 2161,
    "protein": 21.61,
    "carbs": 9.76,
    "fat": 43.22,
    "icon": "grain"
  },
  {
    "id": "ifct_h011",
    "name": "Gingelly seeds, white (Nuvvulu / Til)",
    "category": "vegetable",
    "calories": 2174,
    "protein": 21.7,
    "carbs": 10.83,
    "fat": 43.05,
    "icon": "grain"
  },
  {
    "id": "ifct_h012",
    "name": "Ground nut (Verusenaga / Moog phali)",
    "category": "vegetable",
    "calories": 2176,
    "protein": 23.65,
    "carbs": 17.27,
    "fat": 39.63,
    "icon": "grain"
  },
  {
    "id": "ifct_h013",
    "name": "Mustard seeds (Avalu / Rai)",
    "category": "vegetable",
    "calories": 2132,
    "protein": 19.51,
    "carbs": 16.8,
    "fat": 40.19,
    "icon": "grain"
  },
  {
    "id": "ifct_h014",
    "name": "Linseeds (Avise ginzalu / Alsi)",
    "category": "vegetable",
    "calories": 1857,
    "protein": 18.55,
    "carbs": 10.99,
    "fat": 35.67,
    "icon": "grain"
  },
  {
    "id": "ifct_h015",
    "name": "Niger seeds, black (Valasulu / Kala til)",
    "category": "vegetable",
    "calories": 2144,
    "protein": 18.92,
    "carbs": 22.98,
    "fat": 38.61,
    "icon": "grain"
  },
  {
    "id": "ifct_h016",
    "name": "Niger seeds, grey (Valasulu / Kala til)",
    "category": "vegetable",
    "calories": 2128,
    "protein": 18.34,
    "carbs": 20.59,
    "fat": 39.53,
    "icon": "grain"
  },
  {
    "id": "ifct_h017",
    "name": "Pine seeds (Chilgoza)",
    "category": "vegetable",
    "calories": 2486,
    "protein": 12.55,
    "carbs": 26.77,
    "fat": 48.79,
    "icon": "grain"
  },
  {
    "id": "ifct_h018",
    "name": "Pistachio nuts (Pista / Pista)",
    "category": "vegetable",
    "calories": 2257,
    "protein": 23.35,
    "carbs": 15.82,
    "fat": 42.49,
    "icon": "grain"
  },
  {
    "id": "ifct_h019",
    "name": "Safflower seeds (Kusuma ginzalu / Kardi)",
    "category": "vegetable",
    "calories": 1981,
    "protein": 17.66,
    "carbs": 30.18,
    "fat": 30.87,
    "icon": "grain"
  },
  {
    "id": "ifct_h020",
    "name": "Sunflower seeds (Podduthirugidi puvvu ginzalu / Surya mukhi)",
    "category": "vegetable",
    "calories": 2453,
    "protein": 23.53,
    "carbs": 6.85,
    "fat": 51.85,
    "icon": "grain"
  },
  {
    "id": "ifct_h021",
    "name": "Walnut (Akrot kaya / Akhrot)",
    "category": "vegetable",
    "calories": 2809,
    "protein": 14.92,
    "carbs": 10.14,
    "fat": 64.27,
    "icon": "grain"
  },
  {
    "id": "ifct_i001",
    "name": "Jaggery, cane (Bellam / Gud)",
    "category": "vegetable",
    "calories": 1480,
    "protein": 1.85,
    "carbs": 84.87,
    "fat": 0.16,
    "icon": "water_drop"
  },
  {
    "id": "ifct_i002",
    "name": "Sugarcane, juice (Cheruku rasam / Ganne-ka-ras)",
    "category": "vegetable",
    "calories": 242,
    "protein": 0.16,
    "carbs": 13.11,
    "fat": 0.4,
    "icon": "water_drop"
  },
  {
    "id": "ifct_j001",
    "name": "Button mushroom, fresh (Putta Godugu)",
    "category": "vegetable",
    "calories": 115,
    "protein": 3.68,
    "carbs": 1.98,
    "fat": 0.42,
    "icon": "eco"
  },
  {
    "id": "ifct_j002",
    "name": "Chicken mushroom, fresh (Putta Godugu)",
    "category": "vegetable",
    "calories": 89,
    "protein": 1.84,
    "carbs": 2.76,
    "fat": 0.25,
    "icon": "eco"
  },
  {
    "id": "ifct_j003",
    "name": "Shiitake mushroom, fresh (Putta Godugu)",
    "category": "vegetable",
    "calories": 243,
    "protein": 3.19,
    "carbs": 8.98,
    "fat": 0.76,
    "icon": "eco"
  },
  {
    "id": "ifct_j004",
    "name": "Oyster mushroom, dried (Putta Godugu)",
    "category": "vegetable",
    "calories": 1019,
    "protein": 19.04,
    "carbs": 33.07,
    "fat": 2.86,
    "icon": "eco"
  },
  {
    "id": "ifct_k001",
    "name": "Toddy (Kallu / Tarai)",
    "category": "vegetable",
    "calories": 101,
    "protein": 0.18,
    "carbs": 5.72,
    "fat": 0.03,
    "icon": "eco"
  },
  {
    "id": "ifct_k002",
    "name": "Coconut water (Kobbari neeru / Nariyal ka pani)",
    "category": "vegetable",
    "calories": 64,
    "protein": 0.26,
    "carbs": 3.16,
    "fat": 0.16,
    "icon": "eco"
  },
  {
    "id": "ifct_l001",
    "name": "Milk, whole, Buffalo (Gedha/Barre palu / Bhains ka dhood)",
    "category": "vegetable",
    "calories": 449,
    "protein": 3.68,
    "carbs": 8.39,
    "fat": 6.58,
    "icon": "local_cafe"
  },
  {
    "id": "ifct_l002",
    "name": "Milk, whole, Cow (Aavu paalu / Gai ka doodh)",
    "category": "vegetable",
    "calories": 305,
    "protein": 3.26,
    "carbs": 4.94,
    "fat": 4.48,
    "icon": "local_cafe"
  },
  {
    "id": "ifct_l003",
    "name": "Paneer (Paalavirugudu / Chhena)",
    "category": "vegetable",
    "calories": 1079,
    "protein": 18.86,
    "carbs": 12.41,
    "fat": 14.78,
    "icon": "local_cafe"
  },
  {
    "id": "ifct_l004",
    "name": "Khoa (Khoa / , Kan)",
    "category": "vegetable",
    "calories": 1322,
    "protein": 16.34,
    "carbs": 16.53,
    "fat": 20.62,
    "icon": "local_cafe"
  },
  {
    "id": "ifct_t001",
    "name": "Coconut oil (Kobbari nune / Nariyal tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t002",
    "name": "Corn oil (Mokka jonna nune / Makai ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100.01,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t003",
    "name": "Cotton seed oil (Prathi ginjala nune / Kapas ka tel, Binola tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 99.99,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t004",
    "name": "Gingelly oil (Nuvvula nune / Til ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t005",
    "name": "Groundnut oil (Verusenaga nune, Pallila nune / Moongphali ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t006",
    "name": "Mustard oil (Aava nune / Sarson ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t007",
    "name": "Palm oil (Taati nune / Taad ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t008",
    "name": "Rice bran oil (Tavudu nune / Chawal ki bhusi ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t009",
    "name": "Safflower oil (Kusuma nune / Kusum ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100.01,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t010",
    "name": "Safflower oil (blended)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t011",
    "name": "Soyabean oil (Soyabean nune / Soyabean tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t012",
    "name": "Sunflower oil (Poddu tirugudu nune, Suryakanthi nune / Surajmukhi ka tel)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t013",
    "name": "Ghee (Neyyi)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  },
  {
    "id": "ifct_t014",
    "name": "Vanaspati (Dalda / Dalda)",
    "category": "vegetable",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 100,
    "icon": "water_drop"
  }
];

const DEFAULT_MEATS = [
  {
    "id": "mutton_curry",
    "name": "Mutton Kura (Telangana Mutton Curry)",
    "category": "meat",
    "calories": 180,
    "protein": 18,
    "carbs": 3,
    "fat": 11,
    "icon": "restaurant_menu"
  },
  {
    "id": "chicken_curry",
    "name": "Kodi Kura (Telangana Chicken Curry)",
    "category": "meat",
    "calories": 160,
    "protein": 20,
    "carbs": 2,
    "fat": 8,
    "icon": "restaurant"
  },
  {
    "id": "chepala_pulusu",
    "name": "Chepala Pulusu (Traditional Fish Curry)",
    "category": "meat",
    "calories": 110,
    "protein": 18,
    "carbs": 2,
    "fat": 4,
    "icon": "set_meal"
  },
  {
    "id": "chepala_fry",
    "name": "Chepala Iguru (Telangana Fish Fry)",
    "category": "meat",
    "calories": 140,
    "protein": 19,
    "carbs": 1.5,
    "fat": 6.5,
    "icon": "set_meal"
  },
  {
    "id": "boti_curry",
    "name": "Boti Kura (Goat Tripe Curry)",
    "category": "meat",
    "calories": 130,
    "protein": 14,
    "carbs": 2,
    "fat": 7,
    "icon": "dinner_dining"
  },
  {
    "id": "talakaya_curry",
    "name": "Talakaya Kura (Goat Head Curry)",
    "category": "meat",
    "calories": 190,
    "protein": 16,
    "carbs": 2,
    "fat": 13,
    "icon": "dinner_dining"
  },
  {
    "id": "royyala_curry",
    "name": "Royyala Iguru (Prawns Curry)",
    "category": "meat",
    "calories": 120,
    "protein": 18,
    "carbs": 2,
    "fat": 4,
    "icon": "set_meal"
  },
  {
    "id": "guddu_pulusu",
    "name": "Guddu Pulusu (Egg Tamarind Curry)",
    "category": "meat",
    "calories": 95,
    "protein": 6,
    "carbs": 4,
    "fat": 6,
    "icon": "egg"
  },
  {
    "id": "boiled_egg",
    "name": "Boiled Egg (Standard)",
    "category": "meat",
    "calories": 155,
    "protein": 13,
    "carbs": 1.1,
    "fat": 11,
    "icon": "egg"
  },
  {
    "id": "ifct_m001",
    "name": "Egg, poultry, whole, raw (Guddu / Anda)",
    "category": "meat",
    "calories": 564,
    "protein": 13.28,
    "carbs": 0,
    "fat": 9.15,
    "icon": "egg"
  },
  {
    "id": "ifct_m002",
    "name": "Egg, poultry, white, raw (Guddu Tella Sona / Ande ki Safedi)",
    "category": "meat",
    "calories": 187,
    "protein": 10.84,
    "carbs": 0,
    "fat": 0.06,
    "icon": "egg"
  },
  {
    "id": "ifct_m003",
    "name": "Egg, poultry, yolk, raw (Guddu Pacha Sona / Ande ki Zardi)",
    "category": "meat",
    "calories": 1242,
    "protein": 15.74,
    "carbs": 0,
    "fat": 26.34,
    "icon": "egg"
  },
  {
    "id": "ifct_m004",
    "name": "Egg, poultry, whole, boiled (Udikinchina Guddu / Ubla Anda)",
    "category": "meat",
    "calories": 618,
    "protein": 13.43,
    "carbs": 0,
    "fat": 10.54,
    "icon": "egg"
  },
  {
    "id": "ifct_m005",
    "name": "Egg, poultry, white, boiled (Udikinchina Tella Sona / Ubla Safedi)",
    "category": "meat",
    "calories": 220,
    "protein": 12.37,
    "carbs": 0,
    "fat": 0.26,
    "icon": "egg"
  },
  {
    "id": "ifct_m006",
    "name": "Egg, poultry, yolk, boiled (Udikinchina Pacha Sona / Ubla Zardi)",
    "category": "meat",
    "calories": 1290,
    "protein": 16.13,
    "carbs": 0,
    "fat": 27.46,
    "icon": "egg"
  },
  {
    "id": "ifct_m007",
    "name": "Egg, poultry, omlet (Aamlet)",
    "category": "meat",
    "calories": 710,
    "protein": 16.53,
    "carbs": 0,
    "fat": 11.6,
    "icon": "egg"
  },
  {
    "id": "ifct_m008",
    "name": "Egg, country hen, whole, raw (Naatu Kodi Guddu / Desi Murgi ka Anda)",
    "category": "meat",
    "calories": 704,
    "protein": 13.14,
    "carbs": 0,
    "fat": 13,
    "icon": "egg"
  },
  {
    "id": "ifct_m009",
    "name": "Egg, country hen, whole, boiled (Udikinchina Naatu Kodi Guddu / Ubla Desi Murgi ka Anda)",
    "category": "meat",
    "calories": 767,
    "protein": 14.43,
    "carbs": 0,
    "fat": 14.1,
    "icon": "egg"
  },
  {
    "id": "ifct_m010",
    "name": "Egg, country hen, omlet (Desi Aamlet)",
    "category": "meat",
    "calories": 855,
    "protein": 14.8,
    "carbs": 0,
    "fat": 16.3,
    "icon": "egg"
  },
  {
    "id": "ifct_m011",
    "name": "Egg, duck, whole, boiled (Udikinchina Baathu Guddu / Ubla Batakh ka Anda)",
    "category": "meat",
    "calories": 738,
    "protein": 13.8,
    "carbs": 0,
    "fat": 13.61,
    "icon": "egg"
  },
  {
    "id": "ifct_m012",
    "name": "Egg, duck, whole, raw (Baathu Guddu / Batakh ka Anda)",
    "category": "meat",
    "calories": 760,
    "protein": 14.6,
    "carbs": 0,
    "fat": 13.83,
    "icon": "egg"
  },
  {
    "id": "ifct_m013",
    "name": "Egg, duck, whole, omlet (Batakh Aamlet)",
    "category": "meat",
    "calories": 804,
    "protein": 15.1,
    "carbs": 0,
    "fat": 14.8,
    "icon": "egg"
  },
  {
    "id": "ifct_m014",
    "name": "Egg, quial, whole, raw (Burusu Pitta Guddu / Bater ka Anda)",
    "category": "meat",
    "calories": 635,
    "protein": 12.39,
    "carbs": 0,
    "fat": 11.46,
    "icon": "egg"
  },
  {
    "id": "ifct_m015",
    "name": "Egg, quial, whole, boiled (Udikinchina Burusu Pitta Guddu / Ubla Bater ka Anda)",
    "category": "meat",
    "calories": 647,
    "protein": 13.03,
    "carbs": 0,
    "fat": 11.5,
    "icon": "egg"
  },
  {
    "id": "ifct_n001",
    "name": "Chicken, poultry, leg, skinless (Kodi Kaallu / Murga Tang/Murgi ki Raan)",
    "category": "meat",
    "calories": 1605,
    "protein": 19.44,
    "carbs": 0,
    "fat": 12.64,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n002",
    "name": "Chicken, poultry, thigh, skinless (Kodi Thodala Mamsam / Murge ki Raan/Jangh)",
    "category": "meat",
    "calories": 836,
    "protein": 18.18,
    "carbs": 0,
    "fat": 14.23,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n003",
    "name": "Chicken, poultry, breast, skinless (Kodi Chaati Mamsam / Murge ka Seena)",
    "category": "meat",
    "calories": 704,
    "protein": 21.81,
    "carbs": 0,
    "fat": 9,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n004",
    "name": "Chicken, poultry, wing, skinless (Kodi Rekka / Murge ka Par/Pankh)",
    "category": "meat",
    "calories": 807,
    "protein": 17.42,
    "carbs": 0,
    "fat": 13.81,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n005",
    "name": "Poultry, chicken, liver (Kodi Kaleyam / Murge ki Kaleji)",
    "category": "meat",
    "calories": 518,
    "protein": 21.57,
    "carbs": 0,
    "fat": 4.08,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n006",
    "name": "Poultry, chicken, gizzard (Kodi Gizzardu / Murge ki Pathri/Sangdana)",
    "category": "meat",
    "calories": 386,
    "protein": 18.22,
    "carbs": 0,
    "fat": 2.07,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n007",
    "name": "Country hen, leg, with skin (Naatu Kodi Kaallu / Desi Murge ki Tang/Raan)",
    "category": "meat",
    "calories": 723,
    "protein": 17.01,
    "carbs": 0,
    "fat": 11.73,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n008",
    "name": "Country hen, thigh, with skin (Naatu Kodi Thodala Mamsam / Desi Murge ki Raan/Jangh)",
    "category": "meat",
    "calories": 785,
    "protein": 18.29,
    "carbs": 0,
    "fat": 12.82,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n009",
    "name": "Country hen, breast, with skin (Naatu Kodi Chaati Mamsam / Desi Murge ka Seena)",
    "category": "meat",
    "calories": 753,
    "protein": 22.08,
    "carbs": 0,
    "fat": 10.2,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n010",
    "name": "Country hen, wing, with skin (Naatu Kodi Rekka / Desi Murge ka Par/Pankh)",
    "category": "meat",
    "calories": 764,
    "protein": 18.65,
    "carbs": 0,
    "fat": 12.09,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n011",
    "name": "Duck, meat, with skin (Baathu Mamsam / Batakh ka Gosht)",
    "category": "meat",
    "calories": 547,
    "protein": 19.07,
    "carbs": 0,
    "fat": 6.03,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n012",
    "name": "Emu, meat, skinless (Emu Mamsam / Emu Gosht)",
    "category": "meat",
    "calories": 556,
    "protein": 22.65,
    "carbs": 0,
    "fat": 4.62,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n013",
    "name": "Guinea fowl, meat, with skin (Guinea Kodi Mamsam / Guinea Murga Gosht)",
    "category": "meat",
    "calories": 469,
    "protein": 20.52,
    "carbs": 0,
    "fat": 3.24,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n014",
    "name": "Pigeon, meat, with skin (Paavuramu Mamsam / Kabutar ka Gosht)",
    "category": "meat",
    "calories": 528,
    "protein": 17.94,
    "carbs": 0,
    "fat": 6.03,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n015",
    "name": "Quail, meat, skinless (Burusu Pitta Mamsam / Bater ka Gosht)",
    "category": "meat",
    "calories": 576,
    "protein": 20.92,
    "carbs": 0,
    "fat": 5.95,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n016",
    "name": "Turkey, leg, with skin (Turkey Kaallu / Turkey ki Tang/Raan)",
    "category": "meat",
    "calories": 647,
    "protein": 20.3,
    "carbs": 0,
    "fat": 8.15,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n017",
    "name": "Turkey, thigh, with skin (Turkey Thodalu / Turkey ki Raan/Jangh)",
    "category": "meat",
    "calories": 581,
    "protein": 20.46,
    "carbs": 0,
    "fat": 6.31,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n018",
    "name": "Turkey, breast, with skin (Turkey Chaati Mamsam / Turkey ka Seena)",
    "category": "meat",
    "calories": 671,
    "protein": 21.96,
    "carbs": 0,
    "fat": 8.04,
    "icon": "restaurant"
  },
  {
    "id": "ifct_n019",
    "name": "Turkey, wing, with skin (Turkey Rekka / Turkey ka Par/Pankh)",
    "category": "meat",
    "calories": 771,
    "protein": 21.91,
    "carbs": 0,
    "fat": 10.77,
    "icon": "restaurant"
  },
  {
    "id": "ifct_o001",
    "name": "Goat, shoulder, meat (Meka Bhujamu Mamsam / Bakre ka Kandha/Dast)",
    "category": "meat",
    "calories": 787,
    "protein": 20.33,
    "carbs": 0,
    "fat": 11.94,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o002",
    "name": "Goat, chops (Bakre ki Champ)",
    "category": "meat",
    "calories": 568,
    "protein": 20.39,
    "carbs": 0,
    "fat": 5.98,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o003",
    "name": "Goat, legs (Meka Kaallu / Bakre ki Tangein)",
    "category": "meat",
    "calories": 669,
    "protein": 22.07,
    "carbs": 0,
    "fat": 7.94,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o004",
    "name": "Goat, brain (Meka Medadu / Bakre ka Bheja/Maghaz)",
    "category": "meat",
    "calories": 533,
    "protein": 13.82,
    "carbs": 0,
    "fat": 8.06,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o005",
    "name": "Goat, tongue (Meka Naluka / Bakre ki Zabaan/Jeebh)",
    "category": "meat",
    "calories": 789,
    "protein": 16.63,
    "carbs": 0,
    "fat": 13.68,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o006",
    "name": "Goat, lungs (Meka Oopirithitthulu / Bakre ke Phephde)",
    "category": "meat",
    "calories": 401,
    "protein": 16.86,
    "carbs": 0,
    "fat": 3.09,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o007",
    "name": "Goat, heart (Meka Gunde / Bakre ka Dil)",
    "category": "meat",
    "calories": 492,
    "protein": 19.38,
    "carbs": 0,
    "fat": 4.4,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o008",
    "name": "Goat, liver (Meka Kaleyam / Bakre ki Kaleji)",
    "category": "meat",
    "calories": 526,
    "protein": 20.32,
    "carbs": 0,
    "fat": 4.88,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o009",
    "name": "Goat, tripe (Meka Pottikadupu / Bakre ki Ojri/Boti)",
    "category": "meat",
    "calories": 386,
    "protein": 15.36,
    "carbs": 0,
    "fat": 3.36,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o010",
    "name": "Goat, spleen (Meka Plihamu / Bakre ki Tilli)",
    "category": "meat",
    "calories": 401,
    "protein": 18.45,
    "carbs": 0,
    "fat": 2.37,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o011",
    "name": "Goat, kidneys (Meka Mutrapindalu / Bakre ke Gurde)",
    "category": "meat",
    "calories": 374,
    "protein": 15.6,
    "carbs": 0,
    "fat": 2.93,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o012",
    "name": "Goat, tube (small intestine) (Meka Karulu / Bakre ki Aant)",
    "category": "meat",
    "calories": 525,
    "protein": 12.92,
    "carbs": 0,
    "fat": 8.26,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o013",
    "name": "Goat, testis (Meka Vushanam / Bakre ke Kapure)",
    "category": "meat",
    "calories": 298,
    "protein": 12.32,
    "carbs": 0,
    "fat": 2.39,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o014",
    "name": "Sheep, shoulder (Gorre Bhujamu Mamsam / Bhed ka Kandha/Dast)",
    "category": "meat",
    "calories": 840,
    "protein": 18.24,
    "carbs": 0,
    "fat": 14.31,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o015",
    "name": "Sheep, chops (Bhed ki Champ)",
    "category": "meat",
    "calories": 496,
    "protein": 18,
    "carbs": 0,
    "fat": 5.15,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o016",
    "name": "Sheep, leg (Gorre Kaallu / Bhed ki Tangein)",
    "category": "meat",
    "calories": 686,
    "protein": 21.42,
    "carbs": 0,
    "fat": 8.69,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o017",
    "name": "Sheep, brain (Gorre Medadu / Bhed ka Bheja/Maghaz)",
    "category": "meat",
    "calories": 492,
    "protein": 13.05,
    "carbs": 0,
    "fat": 7.29,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o018",
    "name": "Sheep, tongue (Gorre Naluka / Bhed ki Zabaan/Jeebh)",
    "category": "meat",
    "calories": 783,
    "protein": 16.61,
    "carbs": 0,
    "fat": 13.53,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o019",
    "name": "Sheep, lungs (Gorre Oopirithitthulu / Bhed ke Phephde)",
    "category": "meat",
    "calories": 363,
    "protein": 16.12,
    "carbs": 0,
    "fat": 2.41,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o020",
    "name": "Sheep, heart (Gorre Gunde / Bhed ka Dil)",
    "category": "meat",
    "calories": 445,
    "protein": 18.19,
    "carbs": 0,
    "fat": 3.66,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o021",
    "name": "Sheep, liver (Gorre Kaleyam / Bhed ki Kaleji)",
    "category": "meat",
    "calories": 559,
    "protein": 22.26,
    "carbs": 0,
    "fat": 4.87,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o022",
    "name": "Sheep, tripe (Gorre Pottikadupu / Bhed ki Ojri/Boti)",
    "category": "meat",
    "calories": 435,
    "protein": 16.76,
    "carbs": 0,
    "fat": 4.05,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o023",
    "name": "Sheep, spleen (Gorre Plihamu / Bhed ki Tilli)",
    "category": "meat",
    "calories": 384,
    "protein": 16.02,
    "carbs": 0,
    "fat": 3.02,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o024",
    "name": "Sheep, kidneys (Gorre Mutrapindalu / Bhed ke Gurde)",
    "category": "meat",
    "calories": 384,
    "protein": 16.22,
    "carbs": 0,
    "fat": 2.92,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o025",
    "name": "Beef, shoulder (Aavu Bhujamu Mamsam / Gaay ka Kandha/Dast)",
    "category": "meat",
    "calories": 889,
    "protein": 20.56,
    "carbs": 0,
    "fat": 14.59,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o026",
    "name": "Beef, chops (Gaay ki Champ)",
    "category": "meat",
    "calories": 585,
    "protein": 19.82,
    "carbs": 0,
    "fat": 6.71,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o027",
    "name": "Beef, round (leg) (Aavu Thodala Mamsam / Gaay ki Raan)",
    "category": "meat",
    "calories": 658,
    "protein": 22.64,
    "carbs": 0,
    "fat": 7.38,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o028",
    "name": "Beef, brain (Aavu Medadu / Gaay ka Bheja/Maghaz)",
    "category": "meat",
    "calories": 523,
    "protein": 10.55,
    "carbs": 0,
    "fat": 9.28,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o029",
    "name": "Beef, tongue (Aavu Naluka / Gaay ki Zabaan/Jeebh)",
    "category": "meat",
    "calories": 731,
    "protein": 15.63,
    "carbs": 0,
    "fat": 12.57,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o030",
    "name": "Beef, lungs (Aavu Oopirithitthulu / Gaay ke Phephde)",
    "category": "meat",
    "calories": 351,
    "protein": 15.66,
    "carbs": 0,
    "fat": 2.28,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o031",
    "name": "Beef, heart (Aavu Gunde / Gaay ka Dil)",
    "category": "meat",
    "calories": 433,
    "protein": 17.68,
    "carbs": 0,
    "fat": 3.57,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o032",
    "name": "Beef, liver (Aavu Kaleyam / Gaay ki Kaleji)",
    "category": "meat",
    "calories": 499,
    "protein": 20.73,
    "carbs": 0,
    "fat": 3.96,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o033",
    "name": "Beef, tripe (Aavu Pottikadupu / Gaay ki Ojri/Boti)",
    "category": "meat",
    "calories": 316,
    "protein": 13.1,
    "carbs": 0,
    "fat": 2.51,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o034",
    "name": "Beef, spleen (Aavu Plihamu / Gaay ki Tilli)",
    "category": "meat",
    "calories": 378,
    "protein": 17.42,
    "carbs": 0,
    "fat": 2.22,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o035",
    "name": "Beef, kidneys (Aavu Mutrapindalu / Gaay ke Gurde)",
    "category": "meat",
    "calories": 439,
    "protein": 17.09,
    "carbs": 0,
    "fat": 4.01,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o036",
    "name": "Calf, shoulder (Dooda Bhujamu Mamsam / Bachhde ka Kandha/Dast)",
    "category": "meat",
    "calories": 633,
    "protein": 20.98,
    "carbs": 0,
    "fat": 7.47,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o037",
    "name": "Calf, chops (Bachhde ki Champ)",
    "category": "meat",
    "calories": 524,
    "protein": 22.47,
    "carbs": 0,
    "fat": 3.85,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o038",
    "name": "Calf, round (leg) (Dooda Thodala Mamsam / Bachhde ki Raan)",
    "category": "meat",
    "calories": 615,
    "protein": 21.1,
    "carbs": 0,
    "fat": 6.92,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o039",
    "name": "Calf, brain (Dooda Medadu / Bachhde ka Bheja/Maghaz)",
    "category": "meat",
    "calories": 448,
    "protein": 9.84,
    "carbs": 0,
    "fat": 7.6,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o040",
    "name": "Calf, tongue (Dooda Naluka / Bachhde ki Zabaan/Jeebh)",
    "category": "meat",
    "calories": 737,
    "protein": 17.78,
    "carbs": 0,
    "fat": 11.76,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o041",
    "name": "Calf, heart (Dooda Gunde / Bachhde ka Dil)",
    "category": "meat",
    "calories": 459,
    "protein": 18.84,
    "carbs": 0,
    "fat": 3.75,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o042",
    "name": "Calf, liver (Dooda Kaleyam / Bachhde ki Kaleji)",
    "category": "meat",
    "calories": 503,
    "protein": 21.02,
    "carbs": 0,
    "fat": 3.95,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o043",
    "name": "Calf, spleen (Dooda Plihamu / Bachhde ki Tilli)",
    "category": "meat",
    "calories": 379,
    "protein": 17.71,
    "carbs": 0,
    "fat": 2.12,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o044",
    "name": "Calf, kidneys (Dooda Mutrapindalu / Bachhde ke Gurde)",
    "category": "meat",
    "calories": 387,
    "protein": 15.16,
    "carbs": 0,
    "fat": 3.5,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o045",
    "name": "Mithun, shoulder (Mithun ka Kandha)",
    "category": "meat",
    "calories": 736,
    "protein": 19.05,
    "carbs": 0,
    "fat": 11.14,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o046",
    "name": "Mithun, chops (Mithun ki Champ)",
    "category": "meat",
    "calories": 536,
    "protein": 18.19,
    "carbs": 0,
    "fat": 6.12,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o047",
    "name": "Mithun, round (leg) (Mithun ki Raan)",
    "category": "meat",
    "calories": 485,
    "protein": 19.61,
    "carbs": 0,
    "fat": 4.1,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o048",
    "name": "Pork, shoulder (Pandi Bhujamu Mamsam / Suar ka Kandha)",
    "category": "meat",
    "calories": 993,
    "protein": 17.41,
    "carbs": 0,
    "fat": 18.83,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o049",
    "name": "Pork, chops (Suar ki Champ)",
    "category": "meat",
    "calories": 748,
    "protein": 19.41,
    "carbs": 0,
    "fat": 11.3,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o050",
    "name": "Pork, ham (Suar ki Raan)",
    "category": "meat",
    "calories": 1006,
    "protein": 18.83,
    "carbs": 0,
    "fat": 18.55,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o051",
    "name": "Pork, lungs (Pandi Oopirithitthulu / Suar ke Phephde)",
    "category": "meat",
    "calories": 358,
    "protein": 15.13,
    "carbs": 0,
    "fat": 2.74,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o052",
    "name": "Pork, heart (Pandi Gunde / Suar ka Dil)",
    "category": "meat",
    "calories": 457,
    "protein": 16.31,
    "carbs": 0,
    "fat": 4.87,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o053",
    "name": "Pork, liver (Pandi Kaleyam / Suar ki Kaleji)",
    "category": "meat",
    "calories": 484,
    "protein": 19.89,
    "carbs": 0,
    "fat": 3.94,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o054",
    "name": "Pork, stomach (Pandi Potta / Suar ka Pet)",
    "category": "meat",
    "calories": 550,
    "protein": 15.36,
    "carbs": 0,
    "fat": 7.81,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o055",
    "name": "Pork, spleen (Pandi Plihamu / Suar ki Tilli)",
    "category": "meat",
    "calories": 357,
    "protein": 15.13,
    "carbs": 0,
    "fat": 2.71,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o056",
    "name": "Pork, kidneys (Pandi Mutrapindalu / Suar ke Gurde)",
    "category": "meat",
    "calories": 379,
    "protein": 14.35,
    "carbs": 0,
    "fat": 3.65,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o057",
    "name": "Pork, tube (small intestine) (Pandi Karulu / Suar ki Aant)",
    "category": "meat",
    "calories": 587,
    "protein": 14.96,
    "carbs": 0,
    "fat": 8.98,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o058",
    "name": "Hare, shoulder (Khargosh ka Kandha)",
    "category": "meat",
    "calories": 603,
    "protein": 21.13,
    "carbs": 0,
    "fat": 6.58,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o059",
    "name": "Hare, chops (Khargosh ki Champ)",
    "category": "meat",
    "calories": 445,
    "protein": 20.62,
    "carbs": 0,
    "fat": 2.55,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o060",
    "name": "Hare, leg (Khargosh ki Tang)",
    "category": "meat",
    "calories": 503,
    "protein": 20.52,
    "carbs": 0,
    "fat": 4.16,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o061",
    "name": "Rabbit, shoulder (Kundelu Bhujamu Mamsam / Khargosh ka Kandha)",
    "category": "meat",
    "calories": 635,
    "protein": 20.01,
    "carbs": 0,
    "fat": 7.96,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o062",
    "name": "Rabbit, chops (Khargosh ki Champ)",
    "category": "meat",
    "calories": 565,
    "protein": 22.61,
    "carbs": 0,
    "fat": 4.88,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_o063",
    "name": "Rabbit, leg (Kundelu Kaallu / Khargosh ki Tang)",
    "category": "meat",
    "calories": 584,
    "protein": 21.31,
    "carbs": 0,
    "fat": 5.99,
    "icon": "restaurant_menu"
  },
  {
    "id": "ifct_p001",
    "name": "Allathi (Jinnagow, Jallagu)",
    "category": "meat",
    "calories": 406,
    "protein": 21.77,
    "carbs": 0,
    "fat": 0.98,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p002",
    "name": "Aluva (Nallachanduva, Chanduva, Thellachanduva)",
    "category": "meat",
    "calories": 434,
    "protein": 21.63,
    "carbs": 0,
    "fat": 1.8,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p003",
    "name": "Anchovy (Nattoo)",
    "category": "meat",
    "calories": 367,
    "protein": 19.88,
    "carbs": 0,
    "fat": 0.78,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p004",
    "name": "Ari fish",
    "category": "meat",
    "calories": 415,
    "protein": 22.01,
    "carbs": 0,
    "fat": 1.11,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p005",
    "name": "Betki (Pandu kopah, Dadhara, Pandu menu)",
    "category": "meat",
    "calories": 284,
    "protein": 15.28,
    "carbs": 0,
    "fat": 0.29,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p006",
    "name": "Black snapper",
    "category": "meat",
    "calories": 377,
    "protein": 19.5,
    "carbs": 0,
    "fat": 1.24,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p007",
    "name": "Bombay duck (Cucah sawahri, Coco mottah)",
    "category": "meat",
    "calories": 287,
    "protein": 13.53,
    "carbs": 0,
    "fat": 1.03,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p008",
    "name": "Bommuralu (Kotla pama, Tolli pama)",
    "category": "meat",
    "calories": 485,
    "protein": 22.3,
    "carbs": 0,
    "fat": 2.87,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p009",
    "name": "Cat fish (Thella Jella)",
    "category": "meat",
    "calories": 456,
    "protein": 22.18,
    "carbs": 0,
    "fat": 2.13,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p010",
    "name": "Chakla (Peddah mottah)",
    "category": "meat",
    "calories": 406,
    "protein": 20.21,
    "carbs": 0,
    "fat": 1.68,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p011",
    "name": "Chappal (Kommu Thoka)",
    "category": "meat",
    "calories": 317,
    "protein": 17.17,
    "carbs": 0,
    "fat": 0.67,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p012",
    "name": "Chelu",
    "category": "meat",
    "calories": 366,
    "protein": 20.02,
    "carbs": 0,
    "fat": 0.7,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p013",
    "name": "Chembali (Rangoo)",
    "category": "meat",
    "calories": 406,
    "protein": 20.06,
    "carbs": 0,
    "fat": 1.77,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p014",
    "name": "Eri meen",
    "category": "meat",
    "calories": 454,
    "protein": 22.3,
    "carbs": 0,
    "fat": 2.02,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p015",
    "name": "Gobro",
    "category": "meat",
    "calories": 362,
    "protein": 19.37,
    "carbs": 0,
    "fat": 0.88,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p016",
    "name": "Guitar fish (Sorra Padhangan)",
    "category": "meat",
    "calories": 400,
    "protein": 22.56,
    "carbs": 0,
    "fat": 0.44,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p017",
    "name": "Hilsa (Palasah, Polasa, Palasa, Palia / Hilsa)",
    "category": "meat",
    "calories": 1083,
    "protein": 21.8,
    "carbs": 0,
    "fat": 18.49,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p018",
    "name": "Jallal (Jella)",
    "category": "meat",
    "calories": 420,
    "protein": 21.55,
    "carbs": 0,
    "fat": 1.46,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p019",
    "name": "Jathi vela meen (Karua)",
    "category": "meat",
    "calories": 453,
    "protein": 22.45,
    "carbs": 0,
    "fat": 1.92,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p020",
    "name": "Kadal bral (Bathisaapa)",
    "category": "meat",
    "calories": 368,
    "protein": 18.72,
    "carbs": 0,
    "fat": 1.34,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p021",
    "name": "Kadali (Kadali, Goli)",
    "category": "meat",
    "calories": 530,
    "protein": 22.07,
    "carbs": 0,
    "fat": 4.2,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p022",
    "name": "Kalamaara (Podikimaga, Budathamaga, Boddumaga, Thellamaga, Sahala, Maga-booshee)",
    "category": "meat",
    "calories": 523,
    "protein": 20.89,
    "carbs": 0,
    "fat": 4.54,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p023",
    "name": "Kalava (Bontha)",
    "category": "meat",
    "calories": 374,
    "protein": 19.38,
    "carbs": 0,
    "fat": 1.2,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p024",
    "name": "Kanamayya",
    "category": "meat",
    "calories": 367,
    "protein": 20.19,
    "carbs": 0,
    "fat": 0.65,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p025",
    "name": "Kannadi paarai (Badil)",
    "category": "meat",
    "calories": 423,
    "protein": 22.09,
    "carbs": 0,
    "fat": 1.27,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p026",
    "name": "Karimeen (Cashi mara, Cashimara, Duvvenachepa)",
    "category": "meat",
    "calories": 386,
    "protein": 19.68,
    "carbs": 0,
    "fat": 1.38,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p027",
    "name": "Karnagawala (Karna Gawala)",
    "category": "meat",
    "calories": 363,
    "protein": 19.52,
    "carbs": 0,
    "fat": 0.84,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p028",
    "name": "Kayrai",
    "category": "meat",
    "calories": 454,
    "protein": 20.15,
    "carbs": 0,
    "fat": 3,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p029",
    "name": "Kiriyan (Manjal Parai, Pulli Parai, Para)",
    "category": "meat",
    "calories": 556,
    "protein": 22.49,
    "carbs": 0,
    "fat": 4.7,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p030",
    "name": "Kite fish (Tekku Madava)",
    "category": "meat",
    "calories": 413,
    "protein": 23.07,
    "carbs": 0,
    "fat": 0.56,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p031",
    "name": "Korka (Baikeeli, Kilipothu, Ganam, Samudrakili)",
    "category": "meat",
    "calories": 528,
    "protein": 23.72,
    "carbs": 0,
    "fat": 3.36,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p032",
    "name": "Kulam paarai (Pulli Para)",
    "category": "meat",
    "calories": 501,
    "protein": 21.62,
    "carbs": 0,
    "fat": 3.6,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p033",
    "name": "Maagaa (Maga, Budatha Maga)",
    "category": "meat",
    "calories": 366,
    "protein": 20.11,
    "carbs": 0,
    "fat": 0.67,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p034",
    "name": "Mackerel (Kannangadatha, Kanagurta, Kamangadachalu)",
    "category": "meat",
    "calories": 423,
    "protein": 21.51,
    "carbs": 0,
    "fat": 1.53,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p035",
    "name": "Manda clathi",
    "category": "meat",
    "calories": 398,
    "protein": 21.27,
    "carbs": 0,
    "fat": 1,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p036",
    "name": "Matha",
    "category": "meat",
    "calories": 389,
    "protein": 21.17,
    "carbs": 0,
    "fat": 0.79,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p037",
    "name": "Milk fish (Pallabontha, Polah bontah)",
    "category": "meat",
    "calories": 442,
    "protein": 23.66,
    "carbs": 0,
    "fat": 1.09,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p038",
    "name": "Moon fish",
    "category": "meat",
    "calories": 526,
    "protein": 20.74,
    "carbs": 0,
    "fat": 4.69,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p039",
    "name": "Mullet (Kathiparega, Kathi parenga)",
    "category": "meat",
    "calories": 393,
    "protein": 20.23,
    "carbs": 0,
    "fat": 1.32,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p040",
    "name": "Mural (Wahlah kuddera)",
    "category": "meat",
    "calories": 345,
    "protein": 19.04,
    "carbs": 0,
    "fat": 0.58,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p041",
    "name": "Myil meen",
    "category": "meat",
    "calories": 410,
    "protein": 22.89,
    "carbs": 0,
    "fat": 0.56,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p042",
    "name": "Nalla bontha (Bontha, Kodi Punju, Bontoo)",
    "category": "meat",
    "calories": 364,
    "protein": 19.82,
    "carbs": 0,
    "fat": 0.72,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p043",
    "name": "Narba",
    "category": "meat",
    "calories": 432,
    "protein": 21.95,
    "carbs": 0,
    "fat": 1.6,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p044",
    "name": "Paarai (Para)",
    "category": "meat",
    "calories": 435,
    "protein": 21.58,
    "carbs": 0,
    "fat": 1.84,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p045",
    "name": "Padayappa",
    "category": "meat",
    "calories": 360,
    "protein": 19.7,
    "carbs": 0,
    "fat": 0.69,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p046",
    "name": "Pali kora",
    "category": "meat",
    "calories": 394,
    "protein": 19.25,
    "carbs": 0,
    "fat": 1.81,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p047",
    "name": "Pambada (Nadippussavallu, Peddasavallu, Yellasavallu, Savala, Kothisavallu)",
    "category": "meat",
    "calories": 537,
    "protein": 21.95,
    "carbs": 0,
    "fat": 4.44,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p048",
    "name": "Pandukopa (Pandu Kopa)",
    "category": "meat",
    "calories": 360,
    "protein": 19.73,
    "carbs": 0,
    "fat": 0.65,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p049",
    "name": "Parava (Sudumbu, Sudumbala, Kuthuppu)",
    "category": "meat",
    "calories": 467,
    "protein": 21.5,
    "carbs": 0,
    "fat": 2.74,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p050",
    "name": "Parcus (Noree nalaka)",
    "category": "meat",
    "calories": 361,
    "protein": 19.87,
    "carbs": 0,
    "fat": 0.62,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p051",
    "name": "Parrot fish",
    "category": "meat",
    "calories": 375,
    "protein": 20.82,
    "carbs": 0,
    "fat": 0.57,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p052",
    "name": "Perinkilichai",
    "category": "meat",
    "calories": 387,
    "protein": 20.89,
    "carbs": 0,
    "fat": 0.87,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p053",
    "name": "Phopat (Chanduva, Nallachanduva, Thellachanduva)",
    "category": "meat",
    "calories": 424,
    "protein": 22.05,
    "carbs": 0,
    "fat": 1.33,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p054",
    "name": "Piranha",
    "category": "meat",
    "calories": 549,
    "protein": 20.46,
    "carbs": 0,
    "fat": 5.43,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p055",
    "name": "Pomfret, black (Nallachanduva, Chanduva, Thellachanduva)",
    "category": "meat",
    "calories": 515,
    "protein": 18.91,
    "carbs": 0,
    "fat": 4.83,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p056",
    "name": "Pomfret, snub nose",
    "category": "meat",
    "calories": 375,
    "protein": 21.05,
    "carbs": 0,
    "fat": 0.46,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p057",
    "name": "Pomfret, white (Thellachanduva, Nallachanduva, Chanduva)",
    "category": "meat",
    "calories": 513,
    "protein": 19.02,
    "carbs": 0,
    "fat": 5.12,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p058",
    "name": "Pranel",
    "category": "meat",
    "calories": 405,
    "protein": 19.69,
    "carbs": 0,
    "fat": 1.89,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p059",
    "name": "Pulli paarai (Pulli Parai, Para, Poloosoo parah, Manjal Parai)",
    "category": "meat",
    "calories": 399,
    "protein": 20.06,
    "carbs": 0,
    "fat": 1.55,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p060",
    "name": "Queen fish (Pasupara)",
    "category": "meat",
    "calories": 400,
    "protein": 20.97,
    "carbs": 0,
    "fat": 1.17,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p061",
    "name": "Raai fish",
    "category": "meat",
    "calories": 430,
    "protein": 21.61,
    "carbs": 0,
    "fat": 1.69,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p062",
    "name": "Raai vanthu",
    "category": "meat",
    "calories": 410,
    "protein": 19.39,
    "carbs": 0,
    "fat": 2.17,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p063",
    "name": "Rani (Rani)",
    "category": "meat",
    "calories": 377,
    "protein": 18.83,
    "carbs": 0,
    "fat": 1.49,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p064",
    "name": "Ray fish, bow head, spotted (Pottila sora, Nella dindi)",
    "category": "meat",
    "calories": 349,
    "protein": 19.03,
    "carbs": 0,
    "fat": 0.7,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p065",
    "name": "Red snapper (Rangu, Thundava)",
    "category": "meat",
    "calories": 437,
    "protein": 22.79,
    "carbs": 0,
    "fat": 1.34,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p066",
    "name": "Red snapper, small (Bochelu)",
    "category": "meat",
    "calories": 451,
    "protein": 21.5,
    "carbs": 0,
    "fat": 2.3,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p067",
    "name": "Sadaya",
    "category": "meat",
    "calories": 462,
    "protein": 20.68,
    "carbs": 0,
    "fat": 2.97,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p068",
    "name": "Salmon",
    "category": "meat",
    "calories": 721,
    "protein": 20.97,
    "carbs": 0,
    "fat": 9.86,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p069",
    "name": "Sangada (Goli)",
    "category": "meat",
    "calories": 443,
    "protein": 20.26,
    "carbs": 0,
    "fat": 2.67,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p070",
    "name": "Sankata parai (Jarradandree-parah)",
    "category": "meat",
    "calories": 434,
    "protein": 21.87,
    "carbs": 0,
    "fat": 1.68,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p071",
    "name": "Sardine (Noona-kavallu)",
    "category": "meat",
    "calories": 637,
    "protein": 17.91,
    "carbs": 0,
    "fat": 8.99,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p072",
    "name": "Shark",
    "category": "meat",
    "calories": 398,
    "protein": 21.6,
    "carbs": 0,
    "fat": 0.83,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p073",
    "name": "Shark, hammer head (Sorrah, Koma Sorrah)",
    "category": "meat",
    "calories": 432,
    "protein": 23.4,
    "carbs": 0,
    "fat": 0.8,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p074",
    "name": "Shark, spotted (Potrava, Komarasi, Orookoolti-sorrah, Pollee-makum, Komrasi, Pollee Makum, Corootoolti-sorrah)",
    "category": "meat",
    "calories": 384,
    "protein": 20.95,
    "carbs": 0,
    "fat": 0.75,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p075",
    "name": "Shelavu (Jellow)",
    "category": "meat",
    "calories": 446,
    "protein": 22.46,
    "carbs": 0,
    "fat": 1.74,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p076",
    "name": "Silan",
    "category": "meat",
    "calories": 633,
    "protein": 22.72,
    "carbs": 0,
    "fat": 6.68,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p077",
    "name": "Silk fish",
    "category": "meat",
    "calories": 408,
    "protein": 20.65,
    "carbs": 0,
    "fat": 1.53,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p078",
    "name": "Silver carp",
    "category": "meat",
    "calories": 555,
    "protein": 21.71,
    "carbs": 0,
    "fat": 5.17,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p079",
    "name": "Sole fish",
    "category": "meat",
    "calories": 367,
    "protein": 19.05,
    "carbs": 0,
    "fat": 1.18,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p080",
    "name": "Stingray",
    "category": "meat",
    "calories": 408,
    "protein": 23.98,
    "carbs": 0,
    "fat": 0.68,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p081",
    "name": "Tarlava (Thotha, Thetti)",
    "category": "meat",
    "calories": 414,
    "protein": 21.72,
    "carbs": 0,
    "fat": 1.2,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p082",
    "name": "Tholam",
    "category": "meat",
    "calories": 432,
    "protein": 20.78,
    "carbs": 0,
    "fat": 2.13,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p083",
    "name": "Tilapia",
    "category": "meat",
    "calories": 349,
    "protein": 18.48,
    "carbs": 0,
    "fat": 1.08,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p084",
    "name": "Tuna",
    "category": "meat",
    "calories": 470,
    "protein": 24.5,
    "carbs": 0,
    "fat": 1.44,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p085",
    "name": "Tuna, striped",
    "category": "meat",
    "calories": 403,
    "protein": 21.28,
    "carbs": 0,
    "fat": 1.12,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p086",
    "name": "Valava (Wahlah)",
    "category": "meat",
    "calories": 410,
    "protein": 21.8,
    "carbs": 0,
    "fat": 1.06,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p087",
    "name": "Vanjaram (Vanjiramu, Konema, Varimeen, Yellari, Vellikannan, Ayaokaro)",
    "category": "meat",
    "calories": 570,
    "protein": 22.28,
    "carbs": 0,
    "fat": 5.18,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p088",
    "name": "Vela meen",
    "category": "meat",
    "calories": 537,
    "protein": 22.16,
    "carbs": 0,
    "fat": 4.34,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p089",
    "name": "Vora (Warahwah)",
    "category": "meat",
    "calories": 422,
    "protein": 20.14,
    "carbs": 0,
    "fat": 2.14,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p090",
    "name": "Whale shark (Kettalam Sorrah, Kethalam-sorrah, Kethulam, Kurangu-sorrah, Vulluvan-sorrah)",
    "category": "meat",
    "calories": 401,
    "protein": 21.83,
    "carbs": 0,
    "fat": 0.82,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p091",
    "name": "Xiphinis",
    "category": "meat",
    "calories": 370,
    "protein": 19.82,
    "carbs": 0,
    "fat": 0.88,
    "icon": "set_meal"
  },
  {
    "id": "ifct_p092",
    "name": "Eggs, cat fish (Pabda ande)",
    "category": "meat",
    "calories": 600,
    "protein": 24.68,
    "carbs": 0,
    "fat": 5.28,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q001",
    "name": "Crab (Peetha, Endrakaya / Kekda)",
    "category": "meat",
    "calories": 343,
    "protein": 10.23,
    "carbs": 0,
    "fat": 1.41,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q002",
    "name": "Crab, sea (Peetha, Endrakaya / Kekda)",
    "category": "meat",
    "calories": 283,
    "protein": 15.36,
    "carbs": 0,
    "fat": 0.6,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q003",
    "name": "Lobster, brown (Edu royya / Chappal jhinga)",
    "category": "meat",
    "calories": 292,
    "protein": 15.96,
    "carbs": 0,
    "fat": 0.56,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q004",
    "name": "Lobster, king size (Edu royya / Chappal jhinga)",
    "category": "meat",
    "calories": 375,
    "protein": 18.54,
    "carbs": 0,
    "fat": 0.78,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q005",
    "name": "Mud crab (Buradha peetha / Chikad kekda)",
    "category": "meat",
    "calories": 190,
    "protein": 10,
    "carbs": 0,
    "fat": 0.55,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q006",
    "name": "Oyster",
    "category": "meat",
    "calories": 252,
    "protein": 9.51,
    "carbs": 0,
    "fat": 2.44,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q007",
    "name": "Tiger prawns, brown (Royya / Jhinga)",
    "category": "meat",
    "calories": 273,
    "protein": 14.85,
    "carbs": 0,
    "fat": 0.56,
    "icon": "set_meal"
  },
  {
    "id": "ifct_q008",
    "name": "Tiger Prawns, orange (Puli royya / Bagda jhinga)",
    "category": "meat",
    "calories": 270,
    "protein": 14.25,
    "carbs": 0,
    "fat": 0.74,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r001",
    "name": "Clam, green shell",
    "category": "meat",
    "calories": 243,
    "protein": 12.14,
    "carbs": 0,
    "fat": 0.98,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r002",
    "name": "Clam, white shell, ribbed (Alu chippa, Gulla / Sippi)",
    "category": "meat",
    "calories": 250,
    "protein": 11.82,
    "carbs": 0,
    "fat": 1.34,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r003",
    "name": "Octopus (Ashtabuji / Ashtabahu)",
    "category": "meat",
    "calories": 334,
    "protein": 14.71,
    "carbs": 0,
    "fat": 1.12,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r004",
    "name": "Squid, black (Nalla squid / Kala squid)",
    "category": "meat",
    "calories": 335,
    "protein": 16.1,
    "carbs": 0,
    "fat": 1.07,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r005",
    "name": "Squid, hard shell (Cuttlefish, Samudra peni / Samudra pheni)",
    "category": "meat",
    "calories": 320,
    "protein": 16.82,
    "carbs": 0,
    "fat": 0.93,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r006",
    "name": "Squid, red (Erra squid / Lal squid)",
    "category": "meat",
    "calories": 329,
    "protein": 16.25,
    "carbs": 0,
    "fat": 1.44,
    "icon": "set_meal"
  },
  {
    "id": "ifct_r007",
    "name": "Squid, white, small (Tella squid / Safed squid)",
    "category": "meat",
    "calories": 353,
    "protein": 17.41,
    "carbs": 0,
    "fat": 1.15,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s001",
    "name": "Cat fish (Marpu, Jella / Singee, Singhara)",
    "category": "meat",
    "calories": 518,
    "protein": 15.86,
    "carbs": 0,
    "fat": 6.24,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s002",
    "name": "Catla (Botcha, Botchee, Bocha, Bacha, Krishnabotcha / Catla, Bhakur, Boassa, Katla, Chepti)",
    "category": "meat",
    "calories": 394,
    "protein": 17.94,
    "carbs": 0,
    "fat": 2.15,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s003",
    "name": "Fresh water Eel (Malugu chepa, Bhamu / Baam machli)",
    "category": "meat",
    "calories": 451,
    "protein": 20.41,
    "carbs": 0,
    "fat": 2.63,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s004",
    "name": "Gold fish (Bangaru chepa / Sunahri machli)",
    "category": "meat",
    "calories": 396,
    "protein": 16.91,
    "carbs": 0,
    "fat": 2.94,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s005",
    "name": "Pangas (Pangas machli)",
    "category": "meat",
    "calories": 852,
    "protein": 17.12,
    "carbs": 0,
    "fat": 16.77,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s006",
    "name": "Rohu (Bocha-gandumeenu / Bhobhari, Rohu)",
    "category": "meat",
    "calories": 428,
    "protein": 19.71,
    "carbs": 0,
    "fat": 2.39,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s007",
    "name": "Crab (Peetha, Endrakaya / Kekda)",
    "category": "meat",
    "calories": 327,
    "protein": 13.23,
    "carbs": 0,
    "fat": 0.89,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s008",
    "name": "Prawns, big (Gudi royya / Bada jhinga)",
    "category": "meat",
    "calories": 380,
    "protein": 19.24,
    "carbs": 0,
    "fat": 0.52,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s009",
    "name": "Prawns, small (Chinna royya / Chhota jhinga)",
    "category": "meat",
    "calories": 297,
    "protein": 13.07,
    "carbs": 0,
    "fat": 0.78,
    "icon": "set_meal"
  },
  {
    "id": "ifct_s010",
    "name": "Tiger prawns (Royya / Jhinga)",
    "category": "meat",
    "calories": 284,
    "protein": 14.24,
    "carbs": 0,
    "fat": 0.66,
    "icon": "set_meal"
  }
];

const STORAGE_KEYS = {
  CUSTOM_ITEMS: 'nutricalc_custom_items',
  LOGGED_MEALS: 'nutricalc_logged_meals',
  DAILY_TARGET: 'nutricalc_daily_target',
  THEME_MODE: 'nutricalc_theme_mode'
};

const NutriDB = {
  /**
   * Get all food items (default + custom)
   */
  getAllFoods() {
    const customItems = this.getCustomItems();
    return [...DEFAULT_VEGETABLES, ...DEFAULT_MEATS, ...customItems];
  },

  /**
   * Get food items by category
   */
  getFoodsByCategory(category) {
    const all = this.getAllFoods();
    return all.filter(item => item.category === category);
  },

  /**
   * Find an item by ID
   */
  findItemById(id) {
    const all = this.getAllFoods();
    return all.find(item => item.id === id);
  },

  /**
   * Get custom food items from LocalStorage
   */
  getCustomItems() {
    const stored = localStorage.getItem(STORAGE_KEYS.CUSTOM_ITEMS);
    return stored ? JSON.parse(stored) : [];
  },

  /**
   * Save a new custom food item
   */
  addCustomItem(name, category, calories, protein, carbs, fat) {
    const customItems = this.getCustomItems();
    const newItem = {
      id: 'custom_' + Date.now(),
      name,
      category, // 'vegetable' or 'meat'
      calories: parseFloat(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fat: parseFloat(fat) || 0,
      icon: category === 'vegetable' ? 'eco' : 'restaurant',
      isCustom: true
    };
    customItems.push(newItem);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ITEMS, JSON.stringify(customItems));
    return newItem;
  },

  /**
   * Delete a custom food item
   */
  deleteCustomItem(id) {
    let customItems = this.getCustomItems();
    customItems = customItems.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ITEMS, JSON.stringify(customItems));
  },

  /**
   * Log a calculated meal
   */
  logMeal(name, items, totalCalories, totalProtein, totalCarbs, totalFat) {
    const logged = this.getLoggedMeals();
    const newMeal = {
      id: 'meal_' + Date.now(),
      name: name || 'Custom Meal',
      timestamp: new Date().toISOString(),
      items: items.map(it => ({
        id: it.id,
        name: it.name,
        weight: it.weight,
        calories: it.calories,
        protein: it.protein,
        carbs: it.carbs,
        fat: it.fat
      })),
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein * 10) / 10,
      totalCarbs: Math.round(totalCarbs * 10) / 10,
      totalFat: Math.round(totalFat * 10) / 10
    };
    logged.unshift(newMeal); // Add to beginning
    localStorage.setItem(STORAGE_KEYS.LOGGED_MEALS, JSON.stringify(logged));
    return newMeal;
  },

  /**
   * Get all logged meals
   */
  getLoggedMeals() {
    const stored = localStorage.getItem(STORAGE_KEYS.LOGGED_MEALS);
    return stored ? JSON.parse(stored) : [];
  },

  /**
   * Delete a logged meal
   */
  deleteLoggedMeal(id) {
    let logged = this.getLoggedMeals();
    logged = logged.filter(meal => meal.id !== id);
    localStorage.setItem(STORAGE_KEYS.LOGGED_MEALS, JSON.stringify(logged));
  },

  /**
   * Get daily statistics (for a specific date or today)
   */
  getDailyStats(dateStr) {
    const targetDate = dateStr || new Date().toISOString().split('T')[0];
    const logged = this.getLoggedMeals();
    
    // Filter meals logged on the target date (local timezone check)
    const mealsToday = logged.filter(meal => {
      const mealDate = new Date(meal.timestamp).toISOString().split('T')[0];
      return mealDate === targetDate;
    });

    return mealsToday.reduce((acc, meal) => {
      acc.calories += meal.totalCalories;
      acc.protein += meal.totalProtein;
      acc.carbs += meal.totalCarbs;
      acc.fat += meal.totalFat;
      acc.meals.push(meal);
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0, meals: [] });
  },

  /**
   * Get daily calorie target
   */
  getDailyTarget() {
    const stored = localStorage.getItem(STORAGE_KEYS.DAILY_TARGET);
    return stored ? parseInt(stored, 10) : 2000; // default 2000 kcal
  },

  /**
   * Set daily calorie target
   */
  setDailyTarget(target) {
    localStorage.setItem(STORAGE_KEYS.DAILY_TARGET, target.toString());
  },

  /**
   * Get theme mode (light/dark)
   */
  getThemeMode() {
    return localStorage.getItem(STORAGE_KEYS.THEME_MODE) || 'dark';
  },

  /**
   * Set theme mode
   */
  setThemeMode(mode) {
    localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
  }
};
