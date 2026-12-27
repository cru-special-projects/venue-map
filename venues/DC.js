// Crystal Gateway Marriott, Arlington. Lobby Level and First Floor, from the conference's own maps.
VENUES.DC = {
  title: "Crystal Gateway Marriott",
  places: [
    { name: "Seminars", rooms: ["Salon A", "Salon B", "Salon C", "Salon D", "Salon E", "Salon F", "Salon G", "Salon H", "Salon J", "Salon K", "Pentagon A", "Pentagon B", "Rosslyn I", "Rosslyn II", "National Landing 1", "National Landing 4"], also: ["Seminar Spaces"], quick: true },
    { name: "Main Sessions", rooms: ["Arlington Ballroom"], quick: true },
    { campus: true },
    { name: "Festival of Opportunities", rooms: ["Grand Ballroom"], quick: true },
    { name: "Bookstore", rooms: ["Bookstore"], quick: true },
    { name: "Check-In", rooms: ["Grand Ballroom"], also: ["Student Conference Check-in", "Registration"], quick: true },
    { name: "Prayer Room", rooms: ["National Landing 2", "National Landing 3"], quick: true },
    { name: "Restrooms", rooms: ["Restrooms by Arlington Ballroom", "Restrooms by Grand Office", "Restrooms by Health Club", "Restrooms, Lobby Level"], also: ["bathroom"], quick: true },
    { name: "Info Desk", rooms: ["Info Desk"], quick: true }
  ],
  floors: [
    {
      name: "Lobby Level", short: "Lobby", image: "img/dc-lobby.webp", w: 2296, h: 1616, crop: [100, 400, 2190, 1270],
      labels: [
        { place: "Prayer Room", at: [1430, 416, 1645, 521] },
        { place: "Seminars", at: [946, 479, 1287, 628] }
      ],
      marks: [["restrooms", 1852, 805], ["front desk", 1185, 810], ["entrance", 972, 1008]],
      rooms: [
        { name: "Rosslyn II", at: [518, 682, 616, 767] },
        { name: "Rosslyn I", at: [616, 642, 738, 767] },
        { name: "Rosslyn", say: "Rosslyn I and II", at: [[616, 642], [738, 642], [738, 767], [518, 767], [518, 682], [616, 682]], whole: true },
        { name: "National Landing 2", say: "National Landing II", also: ["National Landing II"], at: [1425, 568, 1535, 661] },
        { name: "National Landing 3", say: "National Landing III", also: ["National Landing III"], at: [1535, 568, 1646, 661] },
        { name: "National Landing 1", say: "National Landing I", also: ["National Landing I"], at: [1377, 701, 1475, 796] },
        { name: "National Landing 4", say: "National Landing IV", also: ["National Landing IV"], at: [1578, 701, 1692, 790] },
        { name: "Restrooms, Lobby Level", plain: true, at: [[1780, 783], [1823, 740], [1925, 819], [1886, 868]] }
      ]
    },
    {
      name: "1st floor", short: "1st", image: "img/dc-1st.webp", w: 2296, h: 1616, crop: [120, 290, 2225, 1390],
      labels: [
        { place: "Seminars", at: [1156, 299, 1440, 582] },
        { room: "Student Lounge", at: [1724, 535, 2033, 607] },
        { place: "Info Desk", at: [233, 1309, 465, 1385] },
        { room: "Mobilization Zone", at: [1023, 1195, 1266, 1298] },
        { place: "Bookstore", at: [1303, 1195, 1497, 1272] },
        { place: "Seminars", at: [1886, 1167, 2217, 1304] }
      ],
      marks: [["restrooms", 690, 1140], ["restrooms", 1625, 690], ["restrooms", 1972, 790]],
      rooms: [
        { name: "Arlington Ballroom", at: [178, 719, 905, 986] },
        { name: "Salon K", say: "Grand K (Salon K)", also: ["Grand K"], at: [1143, 699, 1306, 775] },
        { name: "Salon A", say: "Grand A (Salon A)", also: ["Grand A"], at: [1306, 699, 1465, 775] },
        { name: "Salon J", say: "Grand J (Salon J)", also: ["Grand J"], at: [1143, 775, 1306, 879] },
        { name: "Salon B", say: "Grand B (Salon B)", also: ["Grand B"], at: [1306, 775, 1465, 879] },
        { name: "Salon H", say: "Grand H (Salon H)", also: ["Grand H"], at: [1143, 879, 1306, 966] },
        { name: "Salon C", say: "Grand C (Salon C)", also: ["Grand C"], at: [1306, 879, 1465, 966] },
        { name: "Salon G", say: "Grand G (Salon G)", also: ["Grand G"], at: [1143, 966, 1230, 1059] },
        { name: "Salon F", say: "Grand F (Salon F)", also: ["Grand F"], at: [1230, 966, 1306, 1059] },
        { name: "Salon E", say: "Grand E (Salon E)", also: ["Grand E"], at: [1306, 966, 1391, 1059] },
        { name: "Salon D", say: "Grand D (Salon D)", also: ["Grand D"], at: [1391, 966, 1465, 1059] },
        { name: "Grand Ballroom", at: [1143, 699, 1465, 1059], whole: true },
        { name: "Mobilization Zone", plain: true, at: [1078, 1059, 1309, 1153] },
        { name: "Bookstore", plain: true, at: [1309, 1059, 1467, 1153] },
        { name: "Info Desk", plain: true, at: [424, 1095, 536, 1129] },
        { name: "Student Lounge", say: "Student Lounge (Skyview)", also: ["Student Lounge (Skyview)", "Skyview"], at: [[1622, 803], [1716, 709], [1860, 709], [1894, 739], [1793, 849], [1780, 839], [1622, 839]] },
        { name: "Crystal Boardroom", at: [[1887, 751], [1955, 807], [1917, 853], [1845, 800]] },
        { name: "Pentagon B", at: [[1938, 898], [1993, 836], [2043, 878], [2003, 923], [1983, 928]] },
        { name: "Pentagon A", at: [[1938, 898], [1983, 928], [1990, 940], [1967, 950], [1967, 970], [1953, 980], [1943, 980], [1943, 1000], [1917, 1017], [1883, 1022], [1850, 1020], [1843, 1010]] },
        { name: "Pentagon", say: "Pentagon A and B", at: [[1993, 836], [2043, 878], [2003, 923], [1983, 928], [1990, 940], [1967, 950], [1967, 970], [1953, 980], [1943, 980], [1943, 1000], [1917, 1017], [1883, 1022], [1850, 1020], [1843, 1010]], whole: true },
        { name: "Restrooms by Arlington Ballroom", plain: true, at: [573, 1096, 810, 1167] },
        { name: "Restrooms by Grand Office", plain: true, at: [[1568, 683], [1618, 634], [1685, 684], [1618, 740], [1590, 740]] },
        { name: "Restrooms by Health Club", plain: true, at: [1943, 770, 1998, 805] }
      ]
    }
  ]
};
