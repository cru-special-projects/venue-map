// One entry per location. The key matches "Current Location" in that location's Options tab.
// Room corners are [x, y] on a grid that is w wide and h tall, laid over the floor image.
// A plain [left, top, right, bottom] list is a box; a list of [x, y] pairs is any other shape.
// "also" lists other names the Schedule uses for the same place.
// "crop" is the building itself [left, top, right, bottom], so the map opens without the blank edges.
// plain: true means nothing is ever scheduled there, so the card doesn't mention sessions.
// "marks" are landmarks [name, x, y] for the "near the elevators" line on the card.
// "labels" are the big words and colored boxes drawn on the map; tapping one opens that place or room.
// first: true means the label wins over the room it is printed on.
// { campus: true } marks where the Campus Times button goes; its name and list come from the app's link.
// "places" are everyday names people look for; the ones with quick: true get a button above the map.
// 1st floor: the rooms with seminars on the 2026 Schedule. 3rd floor: the rooms the map's own label points to.
const SEMINARS = [..."ABCDEFGHIJ"].map(x => "WR " + x).concat(["101", "102", "103", "104", "302", "303", "309", "310"]);
window.VENUES = {
  Indianapolis: {
    title: "JW Marriott Indianapolis",
    // Order: most-opened Info pages at Indy last season (Google Analytics, December 28, 2025 to January 1, 2026).
    // The last three had no page views to go by.
    places: [
      { name: "Seminars", rooms: SEMINARS, also: ["Seminar Spaces"], quick: true },
      { name: "Main Sessions", rooms: ["Grand Ballroom"], quick: true },
      { campus: true },
      { name: "Festival of Opportunities", rooms: [..."ABCDEFGHIJ"].map(x => "WR " + x), quick: true },
      { name: "Bookstore", rooms: ["Bookstore"], quick: true },
      { name: "Check-In", rooms: ["101", "102"], also: ["Onsite Check-In", "Registration"], quick: true },
      { name: "Prayer Room", rooms: ["304", "305", "306"], quick: true },
      { name: "Restrooms", rooms: ["Restrooms, 1st floor", "Restrooms by Griffin Hall", "Restrooms by FedEx", "Restrooms by 205", "Restrooms, 3rd floor"], also: ["bathroom"], quick: true },
      { name: "Info Desk", rooms: ["Info Desk"], quick: true },
      { name: "Sensory Room", rooms: ["311"], also: ["Sensory Friendly Live Stream Room"], quick: true }
    ],
    floors: [
      {
        name: "1st floor", short: "1st", image: "img/indy-1st.webp", w: 2296, h: 1616, crop: [100, 225, 2240, 1600],
        labels: [
          { place: "Seminars", at: [1262, 40, 1922, 150] },
          { room: "WR Ballroom", at: [1262, 150, 1922, 220] },
          { room: "WR Ballroom", at: [1030, 625, 1385, 750], first: true }
        ],
        marks: [["elevators", 566, 1482], ["escalators", 1402, 1465], ["restrooms", 2125, 1155], ["stairs", 1916, 1440]],
        rooms: [
          { name: "WR A", say: "White River A", at: [1548, 234, 1824, 443] },
          { name: "WR B", say: "White River B", at: [1548, 443, 1824, 644] },
          { name: "WR C", say: "White River C", at: [1548, 644, 1824, 846] },
          { name: "WR D", say: "White River D", at: [1548, 846, 1824, 1012] },
          { name: "WR E", say: "White River E", at: [1212, 234, 1548, 1012] },
          { name: "WR F", say: "White River F", at: [889, 234, 1212, 1012] },
          { name: "WR G", say: "White River G", at: [613, 846, 889, 1012] },
          { name: "WR H", say: "White River H", at: [613, 644, 889, 846] },
          { name: "WR I", say: "White River I", at: [613, 443, 889, 644] },
          { name: "WR J", say: "White River J", at: [613, 234, 889, 443] },
          { name: "WR Ballroom", say: "White River Ballroom", also: ["White River Ballroom", "WR A-J"], at: [613, 234, 1824, 1012], whole: true },
          { name: "WR Prefunction", say: "White River Prefunction (Onsite Check-In)", also: ["Onsite Check-In"], at: [615, 1013, 1828, 1213] },
          { name: "101", at: [1945, 234, 2226, 457] },
          { name: "102", at: [1945, 457, 2226, 657] },
          { name: "103", at: [1945, 657, 2226, 857] },
          { name: "104", at: [1945, 857, 2226, 1036] },
          { name: "105", at: [1606, 1258, 1819, 1421] },
          { name: "106", at: [1407, 1258, 1606, 1421] },
          { name: "107", at: [1018, 1255, 1221, 1418] },
          { name: "108", at: [814, 1255, 963, 1418] },
          { name: "109", at: [110, 1420, 312, 1588] },
          { name: "Registration", plain: true, at: [614, 1257, 814, 1348] },
          { name: "Restrooms, 1st floor", plain: true, at: [2020, 1125, 2230, 1185] }
        ]
      },
      {
        name: "2nd floor", short: "2nd", image: "img/indy-2nd.webp", w: 2296, h: 1616, crop: [40, 85, 2262, 1312],
        marks: [["elevators", 1520, 185], ["elevators", 1516, 284], ["elevators", 1556, 943], ["elevators", 311, 1281], ["escalators", 880, 1216], ["escalators", 1766, 750], ["restrooms", 1575, 572], ["restrooms", 380, 1020]],
        rooms: [
          { name: "Griffin Hall", also: ["Griffin Exhibition Hall", "Griffin Hall A", "Griffin Hall B"], at: [[1033, 493], [1460, 493], [1464, 520], [1503, 520], [1503, 996], [1574, 996], [1574, 1104], [1033, 1104]] },
          { name: "201", at: [918, 967, 1033, 1102] },
          { name: "202", at: [801, 967, 918, 1102] },
          { name: "203", at: [685, 967, 801, 1102] },
          { name: "204", at: [569, 967, 685, 1102] },
          { name: "205", at: [453, 967, 569, 1102] },
          { name: "206", at: [569, 1176, 689, 1291] },
          { name: "207", at: [455, 1174, 569, 1259] },
          { name: "208", at: [47, 1161, 164, 1292] },
          { name: "209", at: [47, 994, 165, 1161] },
          { name: "Starbucks", plain: true, at: [1576, 1005, 1712, 1072] },
          { name: "FedEx Business Center", plain: true, at: [[1504, 730], [1665, 730], [1684, 840], [1504, 879]] },
          { name: "Skywalk to Convention Center", plain: true, at: [1890, 1093, 2256, 1157] },
          { name: "Restrooms by Griffin Hall", plain: true, at: [[1503, 520], [1637, 506], [1646, 620], [1503, 638]] },
          { name: "Restrooms by FedEx", plain: true, at: [[1504, 668], [1651, 652], [1665, 730], [1504, 730]] },
          { name: "Restrooms by 205", plain: true, at: [307, 938, 455, 1101] }
        ]
      },
      {
        name: "3rd floor", short: "3rd", image: "img/indy-3rd.webp", w: 2296, h: 1616, crop: [112, 34, 2106, 1464],
        labels: [
          { place: "Seminars", at: [946, 98, 1430, 242] },
          { place: "Prayer Room", at: [946, 292, 1430, 436] },
          { place: "Info Desk", at: [946, 593, 1430, 737] },
          { place: "Sensory Room", at: [1856, 622, 2099, 955] }
        ],
        marks: [["elevators", 1560, 540], ["elevators", 1554, 625], ["elevators", 1600, 1131], ["elevators", 569, 1403], ["escalators", 1772, 1040], ["restrooms", 1620, 870]],
        rooms: [
          { name: "Grand Ballroom", also: ["JW Grand Ballroom"], at: [588, 803, 1431, 1288] },
          { name: "300", at: [[1604, 41], [1700, 72], [1686, 114], [1590, 86]] },
          { name: "301", at: [[1577, 146], [1660, 168], [1648, 240], [1557, 222]] },
          { name: "302", at: [[1715, 76], [1803, 105], [1779, 192], [1697, 172]] },
          { name: "303", at: [[1697, 172], [1779, 192], [1758, 279], [1678, 262]] },
          { name: "304", at: [[1668, 282], [1757, 282], [1742, 364], [1656, 346]] },
          { name: "305", at: [[1656, 346], [1742, 364], [1728, 449], [1644, 438]] },
          { name: "306", at: [[1644, 438], [1728, 449], [1722, 534], [1636, 528]] },
          { name: "307", at: [[1528, 366], [1620, 382], [1612, 436], [1520, 426]] },
          { name: "308", at: [[1520, 428], [1612, 438], [1606, 506], [1514, 497]] },
          { name: "309", at: [1630, 630, 1716, 711] },
          { name: "310", at: [1632, 711, 1718, 808] },
          { name: "311", say: "311 (Sensory Friendly Live Stream Room)", at: [[1648, 928], [1726, 916], [1732, 978], [1656, 990]] },
          { name: "312", at: [[1524, 946], [1620, 932], [1632, 996], [1534, 1013]] },
          { name: "313", at: [326, 1338, 439, 1456] },
          { name: "314", at: [326, 1207, 439, 1338] },
          { name: "Info Desk", plain: true, at: [[1658, 992], [1745, 984], [1752, 1024], [1664, 1038]] },
          { name: "Bookstore", plain: true, at: [1456, 1216, 1856, 1361] },
          { name: "Restrooms, 3rd floor", plain: true, at: [[1512, 814], [1722, 808], [1728, 912], [1524, 942]] }
        ]
      }
    ]
  }
};
