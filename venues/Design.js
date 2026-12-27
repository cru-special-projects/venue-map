// Embassy Suites Pittsburgh Downtown, the meeting floor, from the conference's own map. The grid is three times the image's pixels.
VENUES.Design = {
  title: "Embassy Suites Pittsburgh Downtown",
  places: [
    { name: "Seminars", rooms: ["Oliver Pre-Function"], also: ["Seminar Spaces"], quick: true },
    { name: "Main Sessions", rooms: ["Oliver"], quick: true },
    { campus: true },
    { name: "Festival of Opportunities", rooms: ["Grant"], quick: true },
    { name: "Check-In", rooms: ["Oliver Pre-Function"], also: ["Onsite Check-In", "Registration"], quick: true },
    { name: "Prayer Room", rooms: ["Heinz"], quick: true }
  ],
  floors: [
    {
      name: "2nd floor", short: "2nd", image: "img/design-2nd.webp", w: 2001, h: 1110,
      marks: [["stairs", 260, 400], ["stairs", 788, 350]],
      rooms: [
        { name: "Grant Pre-Function", also: ["Grant PF", "Grant Prefunction"], at: [[5, 7], [163, 7], [163, 195], [232, 195], [232, 232], [323, 232], [323, 197], [450, 197], [450, 297], [210, 297], [210, 375], [255, 378], [255, 536], [297, 540], [297, 590], [232, 590], [193, 545], [193, 462], [160, 462], [160, 485], [5, 485]] },
        { name: "Grant", say: "Grant Ballroom", also: ["Grant Ballroom"], at: [[10, 487], [158, 487], [158, 522], [232, 592], [305, 592], [305, 552], [406, 552], [406, 990], [10, 990]] },
        { name: "Brooks", at: [170, 7, 322, 190] },
        { name: "Heinz", at: [[328, 8], [762, 8], [770, 190], [590, 195], [590, 207], [515, 207], [515, 195], [328, 192]] },
        { name: "Oliver Pre-Function", also: ["Oliver PF", "Oliver Prefunction"], at: [[1222, 15], [1995, 15], [1995, 466], [1897, 468], [1897, 485], [1850, 485], [1850, 532], [1813, 532], [1813, 512], [1655, 510], [1655, 532], [1593, 532], [1593, 490], [1570, 478], [1570, 420], [1665, 420], [1665, 450], [1753, 450], [1753, 232], [1702, 232], [1702, 195], [1480, 195], [1480, 236], [1538, 236], [1538, 270], [1495, 275], [1495, 292], [1320, 292], [1320, 192], [1222, 190]] },
        { name: "Oliver", say: "Oliver Ballroom", also: ["Oliver Ballroom"], at: [[1575, 532], [1850, 532], [1850, 492], [1995, 492], [1995, 1078], [1575, 1078]] }
      ]
    }
  ]
};
