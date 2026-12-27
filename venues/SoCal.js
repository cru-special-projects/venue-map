// Hyatt Regency Orange County. Rooms and buttons for the SoCal map.
VENUES.SoCal = (() => {
  const room = (p, x) => [...x].map(k => p + k);
  return {
    title: "Hyatt Regency Orange County",
    places: [
      { name: "Main Sessions", rooms: ["Grand Ballroom"], quick: true },
      { campus: true },
      { name: "Festival of Opportunities", rooms: ["Royal Ballroom"], quick: true },
      { name: "Bookstore", rooms: ["Grand Ballroom Foyer"], also: ["Outside main ballroom"], quick: true },
      { name: "Check-In", rooms: ["Royal Ballroom Hall", ...room("Royal Ballroom ", "CDEF")], also: ["Registration", "Onsite Check-In"], quick: true },
      { name: "Prayer Room", rooms: ["Garden 4"], quick: true },
      { name: "Restrooms", rooms: ["Restrooms by Grand Ballroom", "Restrooms by Starbucks", "Restrooms by Royal Ballroom", "Men's restroom, South Tower 2nd floor", "Women's restroom, South Tower 2nd floor"], also: ["bathroom"], quick: true },
      { name: "Info Desk", rooms: ["Royal Ballroom Foyer"], also: ["Desk outside of Royal Ballroom"], quick: true },
      { name: "The Lounge", rooms: ["Granada"] },
      { name: "All of Terrace", rooms: room("Terrace ", "ABCDEF") }
    ],
    floors: [
      {
        name: "1st floor", short: "1st", image: "img/socal-1st.webp", w: 1848, h: 1988, crop: [40, 150, 1800, 1930],
        labels: [
          { room: "Grand Ballroom", at: [105, 1520, 285, 1550], first: true },
          { room: "Royal Ballroom", at: [1232, 1685, 1336, 1730], first: true }
        ],
        marks: [["elevators", 413, 1035], ["elevators", 890, 1400], ["stairs", 376, 645], ["restrooms", 402, 1158], ["restrooms", 473, 915], ["restrooms", 1262, 1530]],
        rooms: [
          { name: "Garden 1", at: [249, 894, 344, 1005] },
          { name: "Garden 2", at: [249, 789, 345, 894] },
          { name: "Garden 3", at: [249, 619, 345, 789] },
          { name: "Garden 4", at: [416, 619, 529, 791] },
          { name: "Garden Foyer", at: [345, 619, 416, 1005] },
          { name: "Garden Patio", say: "North Garden Tower Patio", at: [138, 600, 237, 1022] },
          { name: "Grand Ballroom Foyer", also: ["Outside main ballroom"], at: [[62, 1215], [123, 1153], [148, 1178], [620, 1178], [675, 1235], [675, 1262], [86, 1262], [86, 1240]] },
          { name: "Grand Ballroom A", at: [86, 1262, 246, 1635] },
          { name: "Grand Ballroom B", at: [246, 1262, 372, 1391] },
          { name: "Grand Ballroom C", at: [246, 1391, 372, 1510] },
          { name: "Grand Ballroom D", at: [246, 1510, 372, 1635] },
          { name: "Grand Ballroom Hall", at: [372, 1262, 431, 1635] },
          { name: "Grand Ballroom E", at: [431, 1262, 587, 1391] },
          { name: "Grand Ballroom F", at: [431, 1391, 587, 1510] },
          { name: "Grand Ballroom G", at: [431, 1510, 587, 1635] },
          { name: "Grand Ballroom", also: ["Main Ballroom"], at: [86, 1262, 587, 1635], whole: true },
          { name: "Imperial", say: "Imperial Room", at: [955, 1393, 1061, 1541] },
          { name: "Regal", say: "Regal Room", at: [1136, 1393, 1230, 1541] },
          { name: "Royal Ballroom Foyer", also: ["Desk outside of Royal Ballroom"], at: [[1061, 1393], [1135, 1393], [1135, 1541], [1230, 1541], [1230, 1609], [955, 1609], [955, 1541], [1061, 1541]] },
          { name: "Royal Ballroom A", at: [992, 1609, 1097, 1745] },
          { name: "Royal Ballroom B", at: [992, 1745, 1097, 1821] },
          { name: "Royal Ballroom Hall", at: [1097, 1609, 1142, 1821] },
          { name: "Royal Ballroom C", at: [1142, 1609, 1218, 1745] },
          { name: "Royal Ballroom D", at: [1142, 1745, 1218, 1821] },
          { name: "Royal Ballroom E", at: [1218, 1609, 1346, 1745] },
          { name: "Royal Ballroom F", at: [1218, 1745, 1346, 1821] },
          { name: "Royal Ballroom", at: [992, 1609, 1346, 1821], whole: true },
          { name: "Terrace A", say: "Plaza Terrace A", also: ["Plaza Terrace A"], at: [1380, 1603, 1480, 1644] },
          { name: "Terrace B", say: "Plaza Terrace B", also: ["Plaza Terrace B"], at: [1380, 1644, 1480, 1683] },
          { name: "Terrace C", say: "Plaza Terrace C", also: ["Plaza Terrace C"], at: [1380, 1683, 1480, 1722] },
          { name: "Terrace D", say: "Plaza Terrace D", also: ["Plaza Terrace D"], at: [1380, 1722, 1480, 1758] },
          { name: "Terrace E", say: "Plaza Terrace E", also: ["Plaza Terrace E"], at: [1380, 1758, 1480, 1798] },
          { name: "Terrace F", say: "Plaza Terrace F", also: ["Plaza Terrace F"], at: [1380, 1798, 1480, 1836] },
          { name: "Hotel Lobby", also: ["Lobby"], at: [690, 1075, 850, 1150] },
          { name: "Front Desk", plain: true, at: [800, 988, 892, 1032] },
          { name: "Starbucks", plain: true, at: [500, 820, 612, 866] },
          { name: "Registration Desk", plain: true, at: [1136, 1355, 1230, 1393] },
          { name: "Restrooms by Grand Ballroom", plain: true, at: [356, 1116, 448, 1177] },
          { name: "Restrooms by Starbucks", plain: true, at: [416, 870, 531, 965] },
          { name: "Restrooms by Royal Ballroom", plain: true, at: [[1234, 1503], [1273, 1492], [1289, 1558], [1248, 1568]] }
        ]
      },
      {
        name: "2nd floor, North Tower", short: "2nd N", image: "img/socal-2nd-north.webp", w: 1110, h: 1560, crop: [95, 40, 980, 1480],
        marks: [["elevators", 613, 938], ["stairs", 472, 430], ["stairs", 622, 1225]],
        rooms: [
          { name: "Salon I", at: [126, 352, 377, 540] },
          { name: "Salon II", at: [128, 167, 398, 352] },
          { name: "Salon III", at: [398, 167, 578, 354] },
          { name: "Salon IV", at: [578, 167, 781, 354] },
          { name: "Salon V", at: [[578, 355], [781, 355], [781, 444], [873, 444], [873, 537], [578, 537]] },
          { name: "Salon VI", at: [737, 724, 956, 904] },
          { name: "Salon VII", at: [737, 904, 956, 1084] },
          { name: "Salon VIII", at: [736, 1084, 956, 1266] },
          { name: "Huntington Suite", at: [125, 541, 400, 674] },
          { name: "Hermosa Suite", at: [123, 675, 357, 813] },
          { name: "Laguna Suite", also: ["Laguna Suite (255 North)"], at: [744, 538, 956, 724] },
          { name: "Malibu Suite", at: [682, 1266, 956, 1459] },
          { name: "Pacific Room", at: [[122, 813], [475, 813], [475, 982], [509, 982], [509, 1072], [208, 1072], [208, 1098], [119, 1098]] },
          { name: "Harbor Room", at: [[208, 1072], [508, 1072], [508, 1459], [293, 1459], [293, 1187], [208, 1187]] }
        ]
      },
      {
        name: "2nd floor, South Tower", short: "2nd S", image: "img/socal-2nd-south.webp", w: 1206, h: 1336, crop: [120, 110, 1125, 1290],
        rooms: [
          { name: "Valencia", at: [150, 227, 397, 647] },
          { name: "Granada", at: [150, 647, 396, 982] },
          { name: "Seville", at: [150, 982, 397, 1256] },
          { name: "Madrid", at: [471, 431, 763, 712] },
          { name: "Barcelona", at: [[471, 712], [706, 712], [706, 897], [630, 968], [471, 968]] },
          { name: "Reception Area", at: [763, 406, 976, 685] },
          { name: "Commodore Boardroom", at: [763, 685, 976, 980] },
          { name: "Men's restroom, South Tower 2nd floor", plain: true, at: [471, 258, 616, 431] },
          { name: "Women's restroom, South Tower 2nd floor", plain: true, at: [471, 968, 616, 1190] }
        ]
      }
    ]
  };
})();
