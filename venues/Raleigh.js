// Hilton Raleigh North Hills. One floor, from the conference's own student map.
VENUES.Raleigh = {
  title: "Hilton Raleigh North Hills",
  places: [
    { name: "Main Sessions", rooms: ["Grand Ballroom 3", "Grand Ballroom 4", "Grand Ballroom 5"], quick: true },
    { campus: true },
    { name: "Bookstore", rooms: ["Grand Ballroom 1", "Grand Ballroom 2"], quick: true },
    { name: "Check-In", rooms: ["Grand Prefunction Area"], also: ["Student Registration", "Registration"], quick: true },
    { name: "Prayer Room", rooms: ["Sandalwood"], also: ["Prayer"], quick: true },
    { name: "Restrooms", rooms: ["Restrooms by the Ballroom", "Restrooms by Conference Hallway"], also: ["bathroom"], quick: true },
    { name: "Info Desk", rooms: ["Grand Prefunction Area"], also: ["Grand Ballroom Welcome Desk"], quick: true },
    { name: "Connection Lodge", rooms: ["Grand Ballroom 1", "Grand Ballroom 2"] },
    { name: "Staff Registration", rooms: ["Capital Registration Room"] }
  ],
  floors: [
    {
      name: "Ground floor", short: "1st", image: "img/raleigh-1st.webp", w: 2560, h: 1706, crop: [248, 0, 2560, 1675],
      marks: [["restrooms", 685, 855], ["restrooms", 1581, 1494], ["lobby", 933, 1581], ["entrance", 316, 751]],
      rooms: [
        { name: "Grand Ballroom 5", say: "Ballroom 5", also: ["Ballroom 5"], at: [485, 0, 1084, 172] },
        { name: "Grand Ballroom 4", say: "Ballroom 4", also: ["Ballroom 4"], at: [485, 172, 1084, 372] },
        { name: "Grand Ballroom 3", say: "Ballroom 3", also: ["Ballroom 3"], at: [485, 372, 1084, 559] },
        { name: "Grand Ballroom 2", say: "Ballroom 2", also: ["Ballroom 2"], at: [485, 559, 786, 749] },
        { name: "Grand Ballroom 1", say: "Ballroom 1", also: ["Ballroom 1"], at: [786, 559, 1084, 749] },
        { name: "Grand Ballroom", also: ["Ballroom"], at: [485, 0, 1084, 749], whole: true },
        { name: "Grand Prefunction Area", say: "Grand Pre-Function Area", also: ["Grand Pre-Function Area"], at: [[270, 0], [484, 0], [484, 766], [356, 781], [345, 770], [275, 703], [248, 696], [248, 22]] },
        { name: "Dogwood", at: [1172, 1006, 1435, 1155] },
        { name: "Boxwood", at: [1172, 1155, 1435, 1349] },
        { name: "Capital Registration Room", at: [1172, 1349, 1407, 1482] },
        { name: "Capital A", also: ["Captial A", "Salon A"], at: [1486, 1006, 1669, 1155] },
        { name: "Capital B", also: ["Salon B"], at: [1486, 1155, 1669, 1303] },
        { name: "Capital C", also: ["Salon C"], at: [1669, 1006, 1846, 1303] },
        { name: "Capital D", also: ["Salon D"], at: [1846, 1006, 2023, 1303] },
        { name: "Capital E", also: ["Salon E"], at: [2023, 1006, 2197, 1303] },
        { name: "Capital F", also: ["Salon F"], at: [2197, 1006, 2371, 1303] },
        { name: "Capital G", also: ["Salon G"], at: [2371, 1006, 2560, 1303] },
        { name: "Congressional", at: [1669, 1361, 1846, 1627] },
        { name: "Judicial", also: ["Judicial (4)"], at: [1846, 1361, 2023, 1627] },
        { name: "Boardroom", also: ["Boardroom (5)"], at: [2023, 1361, 2197, 1627] },
        { name: "Sandalwood", also: ["Sandalwood (6)"], at: [2197, 1361, 2371, 1627] },
        { name: "Oakwood", at: [2371, 1361, 2560, 1627] },
        { name: "Restrooms by the Ballroom", plain: true, at: [523, 795, 848, 915] },
        { name: "Restrooms by Conference Hallway", say: "Restrooms by the Conference Hallway", plain: true, at: [1494, 1361, 1669, 1627] },
        { name: "Private Dining Area", plain: true, at: [461, 917, 778, 1092] },
        { name: "88 Oaks Carolina Kitchen and Bar", say: "88 Oaks Carolina Kitchen and Bar", plain: true, at: [642, 1224, 914, 1311] }
      ]
    }
  ]
};
