// Vision, Hilton Baltimore Inner Harbor. The notes at the top of ../venues.js explain each field.
// The floor images are straight cuts of the 2026 conference map, one per floor.
// The map doesn't number the Key Ballroom sections, so every "Key" room lights the whole ballroom.
VENUES.Vision = {
  title: "Hilton Baltimore Inner Harbor",
  places: [
    { name: "Track Rooms", rooms: ["COA Track", "Ignite Track", "SAN Track", "Multi-Nations Path", "Chinese Track", "Multi-Nations Track"], quick: true },
    { name: "Main Sessions", rooms: ["Holiday Ballroom"], also: ["Main Session"], quick: true },
    { campus: true },
    { name: "Check-In", rooms: ["East Foyer", "South Foyer"], also: ["On-Site Check In", "Registration"], quick: true },
    { name: "Prayer Room", rooms: ["Prayer Room"], quick: true },
    { name: "Restrooms", rooms: ["Restrooms by the Prayer Room", "Restrooms by Holiday Ballroom", "Restrooms by South Foyer", "Restrooms by Johnson", "Restrooms by the Coffee Bean", "Restrooms by Diamond Tavern", "Restrooms by East Foyer, 3rd floor", "Restrooms by Marshall"], also: ["bathroom"], quick: true },
    { name: "Info Desk", rooms: ["East Foyer"], quick: true },
    { name: "Student Lounge", rooms: ["Student Lounge"], quick: true }
  ],
  floors: [
    {
      name: "1st floor", short: "1st", image: "img/vision-1st.webp", w: 1400, h: 720, crop: [15, 70, 1390, 710],
      labels: [{ room: "Peale", at: [1040, 70, 1160, 108] }],
      marks: [["elevators", 575, 232], ["elevators", 380, 167], ["elevators", 975, 140], ["elevators", 1235, 285], ["stairs", 660, 405], ["stairs", 910, 405], ["stairs", 1220, 140]],
      rooms: [
        { name: "Peale", at: [1006, 119, 1180, 206] },
        { name: "Johnson", at: [1041, 249, 1185, 323] },
        { name: "Latrobe", at: [962, 315, 1036, 383] },
        { name: "Ruth", at: [962, 391, 1035, 485] },
        { name: "Lobby", plain: true, at: [[532, 138], [688, 138], [688, 460], [628, 460], [578, 512], [537, 512], [537, 370], [532, 370]] },
        { name: "Lobby by Peale", say: "Lobby", also: ["Lobby"], plain: true, at: [878, 120, 958, 365] },
        { name: "Gift Shop", plain: true, at: [120, 122, 260, 160] },
        { name: "Coffee Bean & Tea Leaf", plain: true, at: [377, 388, 497, 445] },
        { name: "Jimmy John's", plain: true, at: [1260, 120, 1377, 204] },
        { name: "Diamond Tavern", plain: true, at: [[884, 480], [962, 480], [962, 488], [1180, 488], [1135, 588], [884, 588]] },
        { name: "Restrooms by Johnson", plain: true, at: [961, 245, 1039, 311] },
        { name: "Restrooms by the Coffee Bean", plain: true, at: [487, 461, 537, 525] },
        { name: "Restrooms by Diamond Tavern", plain: true, at: [[1170, 411], [1232, 450], [1204, 492], [1142, 452]] }
      ]
    },
    {
      name: "2nd floor", short: "2nd", image: "img/vision-2nd.webp", w: 1760, h: 710, crop: [15, 5, 1745, 705],
      labels: [
        { room: "Conference Office", at: [668, 25, 808, 80] },
        { room: "Mencken", at: [1030, 48, 1145, 80] },
        { room: "Student Lounge", at: [1212, 42, 1412, 75] }
      ],
      marks: [["elevators", 741, 213], ["elevators", 543, 150], ["elevators", 1154, 115], ["elevators", 1415, 268], ["stairs", 828, 385], ["stairs", 1088, 385], ["stairs", 832, 512]],
      rooms: [
        { name: "Holiday Ballroom", say: "Holiday Ballroom (Main Session)", also: ["Holiday Ballroom"], at: [1145, 179, 1367, 580] },
        { name: "Key Ballroom", also: ["Key Locations", "Key 1", "Key 2", "Key 3", "Key 4", "Key 5", "Key 6", "Key 7", "Key 8", "Key 9", "Key 10", "Key 11", "Key 12", "Key 1, 2", "Key 3, 4", "Key 5-6", "Key 7, 9, 10", "Key 8, 11, 12", "Key 11, 12, 8"], at: [216, 294, 733, 601], whole: true },
        { name: "COA Track", also: ["Track Meeting Locations"], at: [217, 298, 345, 449] },
        { name: "Ignite Track", also: ["Track Meeting Locations"], at: [345, 295, 453, 449] },
        { name: "SAN Track", also: ["Track Meeting Locations"], at: [217, 449, 345, 600] },
        { name: "Multi-Nations Path", also: ["Track Meeting Locations"], at: [345, 449, 453, 600] },
        { name: "Chinese Track", also: ["Track Meeting Locations"], at: [499, 295, 732, 449] },
        { name: "Multi-Nations Track", also: ["Track Meeting Locations"], at: [499, 449, 732, 600] },
        { name: "Student Lounge", say: "Student Lounge (Calloway)", also: ["Calloway"], at: [1256, 87, 1366, 142] },
        { name: "Blake", at: [1172, 88, 1248, 142] },
        { name: "Mencken", at: [1060, 90, 1112, 142] },
        { name: "Poe", also: ["Poe A, B"], at: [1446, 87, 1573, 142], whole: true },
        { name: "Poe A", at: [1446, 87, 1501, 142] },
        { name: "Poe B", at: [1501, 87, 1573, 142] },
        { name: "Prayer Room", say: "Prayer Room (Pickersgill)", also: ["Pickersgill"], at: [[780, 90], [864, 90], [864, 140], [813, 140], [813, 157], [780, 157]] },
        { name: "Conference Office", say: "Conference Office (Armistead)", also: ["Armistead"], at: [710, 90, 773, 158] },
        { name: "East Foyer", say: "East Foyer (Check-In, Info Desk)", also: ["East Foyer"], plain: true, at: [735, 290, 862, 580] },
        { name: "South Foyer", at: [478, 604, 798, 698] },
        { name: "West Foyer by Key", say: "West Foyer", also: ["West Foyer"], plain: true, at: [181, 290, 213, 634] },
        { name: "West Foyer by Holiday", say: "West Foyer", also: ["West Foyer"], plain: true, at: [1062, 202, 1141, 340] },
        { name: "UPS Store", plain: true, at: [[595, 91], [706, 91], [706, 176], [640, 176], [640, 195], [595, 195]] },
        { name: "Restrooms by the Prayer Room", plain: true, at: [642, 180, 704, 250] },
        { name: "Restrooms by Holiday Ballroom", plain: true, at: [1397, 173, 1533, 241] },
        { name: "Restrooms by South Foyer", plain: true, at: [209, 638, 470, 692] }
      ]
    },
    {
      name: "3rd floor", short: "3rd", image: "img/vision-3rd.webp", w: 1720, h: 804, crop: [10, 5, 1135, 795],
      labels: [
        { room: "Brent", at: [805, 122, 875, 154] },
        { room: "Chase", at: [795, 248, 875, 280] },
        { room: "Stone", at: [802, 350, 875, 382] },
        { room: "Douglass", at: [1146, 122, 1262, 154] },
        { room: "Hopkins", at: [1150, 248, 1256, 280] },
        { room: "Tilghman", at: [1150, 350, 1270, 382] },
        { room: "Carroll", at: [636, 762, 724, 792] },
        { room: "Tubman", at: [850, 762, 952, 792] }
      ],
      marks: [["stairs", 1082, 443], ["stairs", 248, 715], ["restrooms", 932, 505], ["restrooms", 365, 690]],
      rooms: [
        { name: "Brent", at: [[897, 36], [983, 60], [983, 209], [897, 209]] },
        { name: "Douglass", also: ["Douglas"], at: [[1042, 60], [1128, 36], [1128, 209], [1042, 209]] },
        { name: "Chase", at: [896, 215, 985, 315] },
        { name: "Hopkins", at: [1040, 215, 1128, 315] },
        { name: "Stone", at: [896, 321, 985, 420] },
        { name: "Tilghman", at: [1040, 321, 1128, 420] },
        { name: "Paca", at: [15, 589, 175, 744] },
        { name: "Marshall", at: [421, 645, 564, 744] },
        { name: "Carroll", at: [573, 645, 783, 744] },
        { name: "Tubman", at: [791, 645, 1015, 744] },
        { name: "East Foyer, 3rd floor", plain: true, at: [970, 468, 1124, 546] },
        { name: "South Foyer, 3rd floor", plain: true, at: [182, 578, 858, 636] },
        { name: "Restrooms by East Foyer, 3rd floor", plain: true, at: [898, 425, 966, 589] },
        { name: "Restrooms by Marshall", plain: true, at: [302, 639, 418, 743] }
      ]
    }
  ]
};
