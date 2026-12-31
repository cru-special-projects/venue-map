// Hyatt Regency Frisco-Dallas, for SMTLC (the Summer Mission Team Leader Conference), January 2027.
// Floor images are the SMTLC branded maps made in Canva over the hotel's own floor plans (winter-conference notes/152).
// The grid is the Canva page: 1264 x 1264. The hotel's plans do not give floor numbers, so the floors are named by what is on them.
VENUES.Frisco = {
  title: "Hyatt Regency Frisco-Dallas",
  places: [
    { name: "Main Sessions", rooms: ["Regency Ballroom"], quick: true },
    { name: "Help Tables", rooms: ["Regency and Juniper Prefunction"], quick: true },
    { name: "Breakfast", rooms: ["Juniper Ballroom"], quick: true },
    { name: "Prayer Room", rooms: ["Tarrant House"], quick: true },
    { name: "OTL Help Desk", rooms: ["Denton House"], quick: true },
    { name: "Restrooms", rooms: ["Restrooms by Juniper", "Restrooms by Collin", "Restrooms by Grayson"], also: ["bathroom"], quick: true }
  ],
  floors: [
    {
      name: "Ballrooms", short: "Ball", image: "img/frisco-ballrooms.webp", w: 1264, h: 1264, crop: [70, 180, 1200, 1230],
      rooms: [
        { name: "Regency E", at: [136, 543, 334, 949] },
        { name: "Regency D", at: [334, 543, 542, 949] },
        { name: "Regency A", at: [542, 543, 749, 685] },
        { name: "Regency B", at: [542, 685, 749, 824] },
        { name: "Regency C", at: [542, 824, 749, 949] },
        { name: "Regency ABC", say: "Regency A, B and C", at: [542, 543, 749, 949], whole: true },
        { name: "Regency DE", say: "Regency D and E", at: [136, 543, 542, 949], whole: true },
        { name: "Regency ABCD", say: "Regency A to D", at: [334, 543, 749, 949], whole: true },
        { name: "Regency Ballroom", also: ["Regency", "Regency ABCDE"], at: [136, 543, 749, 949], whole: true },
        { name: "Juniper A", at: [848, 536, 1055, 677] },
        { name: "Juniper B", at: [848, 677, 1055, 800] },
        { name: "Juniper C", at: [848, 800, 1055, 924] },
        { name: "Juniper Ballroom", also: ["Juniper"], at: [848, 536, 1055, 924], whole: true },
        { name: "Regency and Juniper Prefunction", say: "Prefunction outside the Regency Ballroom", also: ["Prefunction", "Help Tables"], at: [[136, 424], [1098, 424], [1098, 535], [848, 535], [848, 925], [749, 925], [749, 543], [136, 543]] },
        { name: "Primrose", at: [136, 293, 245, 424] },
        { name: "Bluestem", at: [421, 292, 483, 422] },
        { name: "Laurel Lounge", at: [485, 292, 709, 423] },
        { name: "Magnolia", at: [957, 294, 1098, 425] },
        { name: "Restrooms by Juniper", say: "Restrooms", at: [797, 925, 1036, 1064] }
      ]
    },
    {
      name: "Meeting rooms", short: "Rooms", image: "img/frisco-meeting.webp", w: 1264, h: 1264, crop: [70, 200, 1200, 1180],
      rooms: [
        { name: "Trinity", at: [120, 269, 255, 514] },
        { name: "Sienna", at: [470, 268, 566, 439] },
        { name: "Marigold", at: [568, 269, 683, 439] },
        { name: "Chestnut", at: [926, 270, 1064, 399] },
        { name: "Tarrant House", also: ["Tarrant", "Prayer Room"], at: [723, 516, 872, 643] },
        { name: "Collin House", also: ["Collin"], at: [723, 643, 872, 790] },
        { name: "Denton House", also: ["Denton", "OTL Help Desk"], at: [933, 509, 1136, 642] },
        { name: "Grayson House", also: ["Grayson"], at: [933, 642, 1136, 789] },
        { name: "Restrooms by Collin", say: "Restrooms", at: [723, 790, 872, 875] },
        { name: "Restrooms by Grayson", say: "Restrooms", at: [917, 813, 1033, 936] }
      ]
    }
  ]
};
