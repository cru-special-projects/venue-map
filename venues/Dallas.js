// Dallas: Hyatt Regency Dallas. The notes at the top of venues.js explain every field.
// Lobby and Exhibition grids are the images' own pixels (1938 x 1365). Atrium and Third use 2296 x 1621, the same shape as their images.
VENUES.Dallas = (() => {
  const SEMINARS = ["Landmark A", "Reunion A, B, C", "Reunion E, F", "Reunion G, H", "Cumberland A", "Cumberland G", "Cumberland H", "Cumberland K", "Cumberland L"];
  const EF = ["Reunion E, F, G, H", "Reunion E,F", "Reunion E", "Reunion F"], GH = ["Reunion E, F, G, H", "Reunion G, H", "Reunion G", "Reunion H"];
  return {
    title: "Hyatt Regency Dallas",
    places: [
      { name: "Seminars", rooms: SEMINARS, also: ["Seminar Spaces"], quick: true },
      { name: "Main Sessions", rooms: ["Landmark B, C, D"], also: ["Main Meeting"], quick: true },
      { campus: true },
      { name: "Festival of Opportunities", rooms: ["Marsalis A"], quick: true },
      { name: "Bookstore", rooms: ["Reunion Foyer"], quick: true },
      { name: "Check-In", rooms: ["Reunion Foyer"], also: ["Onsite Check-In", "Registration"], quick: true },
      { name: "Prayer Room", rooms: ["Pegasus Ballroom"], quick: true },
      { name: "Restrooms", rooms: ["Restrooms, Lobby Level", "Restrooms by The Connection", "Restrooms by Cumberland", "Restrooms, Atrium Level"], also: ["bathroom"], quick: true },
      { name: "Info Desk", rooms: ["Trinity A"], quick: true },
      { name: "Student Lounge", rooms: ["Marsalis B"], also: ["The Lounge"] },
      { name: "Paths", rooms: ["Landmark A", "Reunion A, B, C", "Reunion E, F", "Reunion G, H", "Cumberland G", "Cumberland H", "Cumberland K", "Cumberland L"] }
    ],
    floors: [
      {
        name: "Lobby Level", short: "Lobby", image: "img/dallas-lobby.webp", w: 1938, h: 1365, crop: [80, 220, 1890, 1150],
        labels: [
          { place: "Info Desk", at: [815, 228, 1094, 301] },
          { place: "Seminars", at: [1196, 370, 1626, 515] },
          { place: "Prayer Room", at: [1497, 577, 1830, 650] },
          { place: "Check-In", at: [1013, 1072, 1441, 1145] }
        ],
        marks: [["elevators", 1290, 870], ["escalators", 890, 795], ["escalators", 1160, 840], ["restrooms", 825, 625]],
        rooms: [
          { name: "Landmark B, C, D", say: "Landmark B, C, D", also: ["Landmark B", "Landmark C", "Landmark D", "Main Meeting"], at: [[148, 541], [238, 492], [578, 446], [648, 638], [322, 687], [192, 667]] },
          { name: "Landmark A", also: ["Inspire (Landmark A)"], at: [[578, 446], [638, 437], [750, 461], [798, 584], [727, 624], [648, 638]] },
          { name: "Reunion G, H", also: GH, at: [[932, 492], [1059, 516], [988, 667], [857, 642]] },
          { name: "Reunion E, F", also: EF, at: [[1064, 517], [1193, 542], [1122, 693], [993, 668]] },
          { name: "Reunion D", at: [[1196, 543], [1264, 556], [1193, 706], [1125, 693]] },
          { name: "Reunion A, B, C", also: ["Beyond (Reunion A, B, C)"], at: [[1265, 556], [1396, 580], [1324, 731], [1194, 707]] },
          { name: "Reunion Foyer", say: "Reunion Foyer (Onsite Check-In and Bookstore)", also: ["Reunion Foyer (Lobby Level // Ground Floor)", "Onsite Check-In"], at: [[960, 664], [1317, 736], [1296, 780], [975, 717]] },
          { name: "Trinity A", say: "Trinity A (Info Desk)", at: [[835, 660], [910, 674], [890, 723], [814, 709]] },
          { name: "Trinity B", at: [[730, 640], [800, 653], [790, 680], [725, 668]] },
          { name: "Pegasus Ballroom", at: [[1365, 761], [1466, 729], [1514, 784], [1478, 856], [1342, 830], [1367, 777]] },
          { name: "Hotel Lobby", at: [[985, 895], [1155, 925], [1140, 988], [968, 955]] },
          { name: "Trinity Crossing", plain: true, at: [[865, 815], [982, 838], [960, 930], [850, 910]] },
          { name: "Coffee Post", plain: true, at: [1025, 745, 1125, 785] },
          { name: "Restrooms, Lobby Level", plain: true, at: [[793, 603], [871, 607], [862, 652], [783, 640]] }
        ]
      },
      {
        name: "Exhibition Level (basement)", short: "Exhibit", image: "img/dallas-exhibition.webp", w: 1938, h: 1365, crop: [75, 425, 1800, 1200],
        labels: [{ place: "Seminars", at: [1004, 442, 1434, 587] }],
        marks: [["escalators", 920, 815], ["escalators", 1290, 850], ["elevators", 705, 800], ["restrooms", 905, 705], ["restrooms", 1290, 800]],
        rooms: [
          { name: "Marsalis B", say: "Marsalis B (The Lounge)", also: ["Marsalis B // Exhibition Level (Basement Level)", "The Lounge", "Student Lounge"],
            at: [[119, 537], [152, 523], [402, 483], [469, 672], [545, 712], [515, 750], [498, 808], [395, 800], [336, 762], [357, 743], [325, 721], [176, 692], [159, 660], [137, 630], [115, 580], [130, 578], [116, 548]] },
          { name: "Marsalis A", at: [[402, 483], [686, 437], [752, 601], [746, 603], [766, 661], [743, 669], [690, 665], [625, 678], [580, 693], [545, 712], [469, 672]] },
          { name: "Marsalis Foyer", plain: true, at: [[560, 710], [620, 690], [665, 685], [665, 790], [520, 800], [528, 750]] },
          { name: "Cumberland L", at: [[1000, 709], [1067, 722], [1039, 776], [972, 763]] },
          { name: "Cumberland K", at: [[1067, 722], [1134, 735], [1109, 790], [1039, 776]] },
          { name: "Cumberland J", at: [[1134, 735], [1193, 747], [1168, 801], [1109, 790]] },
          { name: "Cumberland I", at: [[1193, 747], [1254, 758], [1227, 812], [1168, 801]] },
          { name: "Cumberland H", at: [[963, 785], [1031, 798], [1004, 853], [949, 842], [956, 818], [947, 815]] },
          { name: "Cumberland G", at: [[1031, 798], [1099, 812], [1073, 866], [1004, 853]] },
          { name: "Cumberland F", at: [[1099, 812], [1160, 823], [1134, 877], [1073, 866]] },
          { name: "Cumberland E", at: [[1160, 823], [1219, 834], [1191, 888], [1134, 877]] },
          { name: "Cumberland C", at: [[956, 855], [1006, 864], [978, 924], [929, 914]] },
          { name: "Cumberland B", at: [[1006, 864], [1058, 874], [1030, 933], [978, 924]] },
          { name: "Cumberland A", also: ["Explore (Cumberland A)"], at: [[1058, 874], [1115, 884], [1087, 944], [1030, 933]] },
          { name: "Reunion Tower Gift Shop", plain: true, at: [[810, 850], [920, 860], [915, 960], [770, 945]] },
          { name: "Business Center", plain: true, at: [1360, 840, 1500, 900] },
          { name: "DART train platforms", plain: true, at: [[765, 1103], [1000, 1137], [933, 1218], [697, 1185]] },
          { name: "Restrooms by The Connection", plain: true, at: [[835, 672], [995, 700], [985, 738], [820, 708]] },
          { name: "Restrooms by Cumberland", plain: true, at: [[1262, 773], [1325, 785], [1305, 828], [1250, 815]] }
        ]
      },
      {
        name: "Atrium Level (2nd floor)", short: "Atrium", image: "img/dallas-atrium.webp", w: 2296, h: 1621, crop: [90, 480, 2160, 1450],
        marks: [["elevators", 1035, 930], ["restrooms", 1365, 1015]],
        rooms: [
          { name: "Windsor", at: [[423, 1038], [586, 1069], [551, 1142], [388, 1111]] },
          { name: "Cockrell", at: [[586, 1069], [723, 1096], [689, 1168], [551, 1142]] },
          { name: "Baker", at: [[723, 1096], [820, 1114], [785, 1187], [689, 1168]] },
          { name: "Bryan-Beeman", at: [[1022, 998], [1067, 1006], [1063, 1012], [1108, 1021], [1111, 1015], [1147, 1022], [1113, 1088], [990, 1064]] },
          { name: "McMillan", also: ["McMillian"], at: [[1451, 992], [1580, 1016], [1543, 1092], [1414, 1067]] },
          { name: "Cotton Bowl", at: [[1137, 751], [1286, 777], [1231, 888], [1087, 860]] },
          { name: "Gaston A", at: [[1628, 1036], [1723, 1094], [1636, 1147], [1543, 1092]] },
          { name: "Gaston B", at: [[1723, 1094], [1829, 1158], [1742, 1209], [1636, 1147]] },
          { name: "Sanger A", at: [[1829, 1158], [1917, 1212], [1832, 1263], [1742, 1209]] },
          { name: "Sanger B", at: [[1917, 1212], [2019, 1276], [1942, 1329], [1832, 1263]] },
          { name: "Moreno A", at: [[1746, 954], [1852, 1018], [1757, 1076], [1658, 1014]] },
          { name: "Moreno B", at: [[1852, 1018], [1955, 1082], [1860, 1138], [1757, 1076]] },
          { name: "Reverchon A", at: [[1955, 1082], [2045, 1138], [1953, 1196], [1860, 1138]] },
          { name: "Reverchon B", at: [[2045, 1138], [2139, 1195], [2050, 1255], [1953, 1196]] },
          { name: "Pryor-Crockett", at: [[1499, 888], [1634, 913], [1594, 999], [1460, 972]] },
          { name: "Kessler", at: [[1625, 928], [1735, 962], [1658, 1014], [1594, 999]] },
          { name: "Centennial Café", plain: true, at: [650, 700, 870, 765] },
          { name: "Parrino's Oven", plain: true, at: [[903, 710], [1095, 747], [1085, 800], [875, 762]] },
          { name: "Monduel's", plain: true, at: [300, 905, 470, 960] },
          { name: "Bogel's Billiards", plain: true, at: [285, 1000, 390, 1055] },
          { name: "Crutchfield's", plain: true, at: [[150, 1040], [245, 1058], [195, 1157], [99, 1138]] },
          { name: "Thornton's Corner", plain: true, at: [[396, 544], [510, 566], [462, 655], [347, 627]] },
          { name: "Point of View", plain: true, at: [825, 1060, 945, 1110] },
          { name: "Restrooms, Atrium Level", plain: true, at: [[1320, 967], [1440, 990], [1405, 1062], [1283, 1043]] }
        ]
      },
      {
        name: "Third Level", short: "3rd", image: "img/dallas-third.webp", w: 2296, h: 1621, crop: [390, 600, 1900, 1410],
        marks: [["elevators", 1000, 870]],
        rooms: [
          { name: "Aerial Queen", also: ["Aerial Queen 353"], at: [[479, 930], [556, 944], [536, 989], [459, 974]] },
          { name: "Dallas Belt", also: ["Dallas Belt 355"], at: [[556, 944], [627, 958], [606, 1001], [536, 989]] },
          { name: "The Central", also: ["The Central 357"], at: [[648, 915], [725, 928], [704, 972], [627, 958]] },
          { name: "McCommas Bluff", also: ["McCommas Bluff 359"], at: [[725, 928], [788, 940], [767, 984], [704, 972]] },
          { name: "Shawnee Trail", also: ["Shawnee Trail A", "Shawnee Trail B", "Shawnee Trail 362"], at: [[810, 899], [943, 925], [921, 968], [790, 941]] },
          { name: "Praetorian", also: ["Praetorian 385"], at: [1625, 1098, 1704, 1144] },
          { name: "Magnolia", also: ["Magnolia 388"], at: [1534, 1146, 1607, 1193] },
          { name: "Santa Fe", also: ["Sante Fe", "Santa Fe 393"], at: [1627, 1191, 1707, 1251] },
          { name: "Mercantile", also: ["Mercantile 396"], at: [1537, 1253, 1610, 1307] },
          { name: "Monagan's Fitness Center", plain: true, at: [[1406, 945], [1580, 1048], [1550, 1082], [1376, 992]] },
          { name: "Pool and Sundeck", plain: true, at: [1190, 775, 1350, 840] }
        ]
      }
    ]
  };
})();
