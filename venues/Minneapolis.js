// Hilton Minneapolis. Rooms from the 2nd and 3rd floor student maps. The grid is the map picture at 2.5 times its pixel size.
VENUES.Minneapolis = {
  title: 'Hilton Minneapolis',
  places: [
    { name: 'Main Sessions', rooms: ['Minneapolis Grand Ballroom'], quick: true },
    { campus: true },
    { name: 'Festival of Opportunities', rooms: ['Marquette Ballroom'], quick: true },
    { name: 'Check-In', rooms: ['Marquette Ballroom'], also: ['Onsite Check-In', 'Registration'], quick: true },
    { name: 'Prayer Room', rooms: ['Directors Row 2'], quick: true },
    { name: 'Restrooms', rooms: ['Restrooms by Conrad', 'Restrooms by Symphony', 'Restrooms by Orchestra', 'Restrooms by the Health Club', 'Restrooms, 3rd floor'], also: ['bathroom'], quick: true },
    { name: 'Info Desk', rooms: ['Red Wing'], quick: true }
  ],
  floors: [
    {
      name: '2nd floor', short: '2nd', image: 'img/minneapolis-2nd.webp', w: 2305, h: 1830, crop: [33, 150, 2242, 1775],
      labels: [
          { room: 'Orchestra Ballroom', at: [1183, 400, 1579, 450], first: true },
          { room: 'Marquette Ballroom', at: [1058, 788, 1467, 838], first: true }
      ],
      marks: [['elevators', 1033, 1312], ['elevators', 1914, 988], ['escalators', 1585, 1298], ['restrooms', 1704, 692], ['restrooms', 692, 979], ['restrooms', 1588, 1471], ['restrooms', 621, 692]],
      rooms: [
          { name: 'Conrad A', at: [[292, 398], [515, 398], [515, 648], [327, 648], [327, 464], [292, 464]] },
          { name: 'Conrad B', at: [520, 265, 679, 511] },
          { name: 'Conrad C', at: [679, 265, 838, 511] },
          { name: 'Conrad D', at: [[846, 414], [993, 414], [993, 604], [971, 626], [846, 626]] },
          { name: 'Conrad Foyer', say: 'Conrad Foyer', at: [[520, 517], [838, 517], [838, 628], [722, 744], [672, 696], [672, 642], [569, 642], [569, 744], [520, 744]] },
          { name: 'Orchestra Ballroom', also: ['Orchestra'], whole: true, at: [1101, 322, 1664, 623] },
          { name: 'Orchestra A', at: [1101, 322, 1240, 623] },
          { name: 'Orchestra B', at: [1240, 322, 1382, 623] },
          { name: 'Orchestra C', at: [1382, 322, 1524, 623] },
          { name: 'Orchestra D', at: [1524, 322, 1664, 623] },
          { name: 'Shared Prefunction', plain: true, at: [[1096, 627], [1662, 627], [1662, 743], [988, 743]] },
          { name: 'Marquette Ballroom', whole: true, at: [[983, 746], [1511, 746], [1572, 779], [1572, 1116], [1511, 1156], [818, 1156], [818, 952], [983, 952]] },
          { name: 'Marquette Ballroom I', also: ['Marquette I'], at: [818, 952, 957, 1156] },
          { name: 'Marquette Ballroom II', also: ['Marquette II'], at: [957, 952, 1101, 1156] },
          { name: 'Marquette Ballroom III', also: ['Marquette III'], at: [1101, 952, 1263, 1156] },
          { name: 'Marquette Ballroom IV', also: ['Marquette IV'], at: [1263, 952, 1413, 1156] },
          { name: 'Marquette Ballroom V', also: ['Marquette V'], at: [[1413, 952], [1572, 952], [1572, 1116], [1511, 1156], [1413, 1156]] },
          { name: 'Marquette Ballroom VI', also: ['Marquette VI'], at: [[1413, 746], [1511, 746], [1572, 779], [1572, 952], [1413, 952]] },
          { name: 'Marquette Ballroom VII', also: ['Marquette VII'], at: [1263, 746, 1413, 952] },
          { name: 'Marquette Ballroom VIII', also: ['Marquette VIII'], at: [1100, 746, 1263, 952] },
          { name: 'Marquette Ballroom IX', also: ['Marquette IX'], at: [983, 746, 1100, 952] },
          { name: 'Marquette Ballroom Hallway', say: 'Marquette Prefunction', also: ['Marquette Prefunction'], at: [833, 1160, 1575, 1222] },
          { name: 'Symphony Ballroom', also: ['Symphony Ballroom I, II, III, & IV'], whole: true, at: [[421, 1095], [683, 1095], [683, 1571], [837, 1571], [837, 1752], [292, 1752], [292, 1481], [421, 1481]] },
          { name: 'Symphony Ballroom I', also: ['Symphony I'], at: [421, 1095, 683, 1237] },
          { name: 'Symphony Ballroom II', also: ['Symphony II'], at: [421, 1237, 683, 1388] },
          { name: 'Symphony Ballroom III', also: ['Symphony III'], at: [[421, 1388], [683, 1388], [683, 1752], [292, 1752], [292, 1481], [421, 1481]] },
          { name: 'Symphony Ballroom IV', also: ['Symphony IV'], at: [687, 1572, 837, 1752] },
          { name: 'Symphony Promenade', at: [688, 1390, 837, 1568] },
          { name: 'Business Center', plain: true, at: [[1635, 950], [1820, 950], [1820, 1162], [1688, 1162], [1635, 1108]] },
          { name: 'Skyway to City Center', plain: true, at: [292, 942, 596, 1083] },
          { name: 'Skyway to Parking Ramp', plain: true, also: ['Skyway to Leamington Parking Ramp'], at: [996, 265, 1733, 321] },
          { name: 'Skyway to Convention Center', plain: true, at: [1833, 862, 1904, 1029] },
          { name: 'Restrooms by Conrad', plain: true, at: [569, 642, 672, 747] },
          { name: 'Restrooms by Symphony', plain: true, at: [613, 904, 773, 1054] },
          { name: 'Restrooms by Orchestra', plain: true, at: [1664, 492, 1742, 890] },
          { name: 'Restrooms by the Health Club', plain: true, at: [1535, 1373, 1639, 1570] }
      ]
    },
    {
      name: '3rd floor', short: '3rd', image: 'img/minneapolis-3rd.webp', w: 2305, h: 1830, crop: [17, 192, 2167, 1771],
      labels: [
          { room: 'Minneapolis Grand Ballroom', at: [1092, 746, 1408, 838], first: true }
      ],
      marks: [['elevators', 1028, 1358], ['escalators', 1636, 1375], ['restrooms', 350, 1500]],
      rooms: [
          { name: 'Third Floor', say: '3rd Floor', also: ['3rd Floor'], at: [[219, 200], [2079, 200], [2079, 525], [2038, 525], [2038, 1308], [2158, 1308], [2158, 1668], [219, 1668]] },
          { name: 'Prefunction', say: 'Grand Ballroom Prefunction', also: ['Minneapolis Grand Ballroom Foyer', 'Grand Ballroom Prefunction'], at: [[529, 504], [623, 504], [623, 1152], [1879, 1152], [1879, 208], [2079, 208], [2079, 525], [2038, 525], [2038, 1308], [1904, 1308], [1904, 1404], [1746, 1404], [1746, 1522], [479, 1522], [479, 983], [529, 983]] },
          { name: 'Minneapolis Grand Ballroom', also: ['Grand Ballroom'], whole: true, at: [623, 457, 1879, 1149] },
          { name: 'Minneapolis Grand Ballroom-Salon A', say: 'Grand Ballroom, Salon A', also: ['Salon A', 'Grand Ballroom A'], at: [623, 457, 1048, 685] },
          { name: 'Minneapolis Grand Ballroom-Salon B', say: 'Grand Ballroom, Salon B', also: ['Salon B', 'Grand Ballroom B'], at: [623, 685, 1048, 917] },
          { name: 'Minneapolis Grand Ballroom-Salon C', say: 'Grand Ballroom, Salon C', also: ['Salon C', 'Grand Ballroom C'], at: [623, 917, 1048, 1149] },
          { name: 'Minneapolis Grand Ballroom-Salon D', say: 'Grand Ballroom, Salon D', also: ['Salon D', 'Grand Ballroom D'], at: [1048, 457, 1454, 1149] },
          { name: 'Minneapolis Grand Ballroom-Salon E', say: 'Grand Ballroom, Salon E', also: ['Salon E', 'Grand Ballroom E'], at: [1454, 917, 1879, 1149] },
          { name: 'Minneapolis Grand Ballroom-Salon F', say: 'Grand Ballroom, Salon F', also: ['Salon F', 'Grand Ballroom F'], at: [1454, 685, 1879, 917] },
          { name: 'Minneapolis Grand Ballroom-Salon G', say: 'Grand Ballroom, Salon G', also: ['Salon G', 'Grand Ballroom G'], at: [1454, 457, 1879, 685] },
          { name: 'Rochester Room', also: ['Rochester'], at: [[219, 1033], [475, 1033], [475, 1304], [259, 1304], [259, 1144], [219, 1144]] },
          { name: 'Board Room 1', say: 'Boardroom 1', also: ['Boardroom 1'], at: [414, 1524, 557, 1667] },
          { name: 'Board Room 2', say: 'Boardroom 2', also: ['Boardroom 2'], at: [560, 1524, 713, 1667] },
          { name: 'Board Room 3', say: 'Boardroom 3', also: ['Boardroom 3'], at: [717, 1524, 870, 1667] },
          { name: 'Directors Row 1', at: [874, 1524, 1027, 1667] },
          { name: 'Red Wing', say: 'Red Wing Room', also: ['Red Wing Room'], at: [1030, 1524, 1277, 1667] },
          { name: 'Directors Row 2', at: [1280, 1524, 1432, 1667] },
          { name: 'Directors Row 3', at: [1436, 1524, 1588, 1667] },
          { name: 'Directors Row 4', at: [1592, 1524, 1744, 1667] },
          { name: 'Duluth Room', also: ['Duluth'], at: [1746, 1453, 2158, 1668] },
          { name: 'Restrooms, 3rd floor', plain: true, at: [[279, 1370], [477, 1370], [477, 1522], [414, 1522], [414, 1663], [223, 1663], [223, 1523], [279, 1523]] }
      ]
    }
  ]
};
