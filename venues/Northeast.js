// Omni New Haven Hotel at Yale. The meeting rooms are on the second floor, from the conference's own map.
VENUES.Northeast = {
  title: "Omni New Haven Hotel at Yale",
  places: [
    { name: "Main Sessions", rooms: ["Ballroom"], quick: true },
    { campus: true },
    { name: "Prayer Room", rooms: ["Crown"], quick: true },
    { name: "Restrooms", rooms: ["Restrooms by College A and B", "Restrooms by the Ballroom"], also: ["bathroom"], quick: true }
  ],
  floors: [
    {
      name: "2nd floor", short: "2nd", image: "img/northeast-2nd.webp", w: 1158, h: 733, crop: [40, 105, 1125, 665],
      marks: [["restrooms", 250, 298], ["restrooms", 684, 270], ["elevators", 612, 350], ["elevators", 612, 411], ["stairs", 300, 350], ["stairs", 710, 517]],
      rooms: [
        { name: "College A", at: [62, 143, 182, 237] },
        { name: "College B", at: [182, 143, 313, 237] },
        { name: "College", say: "College A and B", at: [62, 143, 313, 237], whole: true },
        { name: "Whitney", at: [87, 261, 160, 337] },
        { name: "Chapel A", at: [63, 340, 160, 390] },
        { name: "Chapel B", at: [63, 390, 160, 433] },
        { name: "Chapel C", at: [63, 433, 160, 487] },
        { name: "Chapel", say: "Chapel A, B and C", at: [63, 340, 160, 487], whole: true },
        { name: "George A", at: [204, 419, 307, 483] },
        { name: "George B", at: [204, 483, 307, 541] },
        { name: "George", say: "George A and B", at: [204, 419, 307, 541], whole: true },
        { name: "Whalley", at: [115, 537, 181, 646] },
        { name: "Wooster", at: [183, 542, 325, 646] },
        { name: "Goffe", at: [323, 318, 409, 357] },
        { name: "York", at: [323, 401, 409, 540] },
        { name: "Church", at: [416, 401, 486, 540] },
        { name: "Crown", at: [493, 401, 541, 487] },
        { name: "Temple", at: [[375, 542], [485, 542], [485, 553], [540, 553], [540, 644], [375, 644]] },
        { name: "Ballroom A", at: [782, 172, 858, 419] },
        { name: "Ballroom B", at: [858, 172, 984, 419] },
        { name: "Ballroom C", at: [984, 172, 1109, 419] },
        { name: "Ballroom D", at: [782, 419, 1109, 488] },
        { name: "Ballroom", at: [782, 172, 1109, 488], whole: true },
        { name: "Pre Assembly", say: "Pre Assembly (outside the Ballroom)", also: ["Pre-Assembly", "Preassembly", "Ballroom Foyer"], at: [[741, 226], [774, 226], [774, 489], [646, 489], [646, 315], [741, 315]] },
        { name: "Foyer", at: [161, 238, 203, 537] },
        { name: "Lobby", plain: true, at: [487, 489, 540, 540] },
        { name: "Elevator Lobby", plain: true, at: [582, 369, 645, 397] },
        { name: "Coat Room", plain: true, at: [582, 488, 642, 525] },
        { name: "ADA Ramp", plain: true, at: [66, 535, 90, 652] },
        { name: "Restrooms by College A and B", plain: true, at: [212, 238, 292, 357] },
        { name: "Restrooms by the Ballroom", plain: true, at: [628, 226, 740, 315] }
      ]
    }
  ]
};
