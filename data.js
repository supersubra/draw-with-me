/* Picture data shared by both versions. Coordinates: 100 x 100 box. Shapes: ["l",x1,y1,x2,y2] line, ["q",x1,y1,cx,cy,x2,y2] curve, ["o",cx,cy,r] circle. Each step: [text, shape, ...] */
const RAW = {
small:[
 {name:"Sun",icon:"☀️",steps:[
  ["Draw a big circle in the middle.",["o",50,50,20]],
  ["Draw one straight line up and one straight line down.",["l",50,24,50,10],["l",50,76,50,90]],
  ["Draw one straight line to the left and one to the right.",["l",24,50,10,50],["l",76,50,90,50]],
  ["Draw slant lines in the top two corners.",["l",32,32,22,22],["l",68,32,78,22]],
  ["Draw slant lines in the bottom two corners.",["l",32,68,22,78],["l",68,68,78,78]]
 ]},
 {name:"Flower",icon:"🌸",steps:[
  ["Draw a small circle in the middle.",["o",50,50,8]],
  ["Draw a circle on the top and one on the bottom.",["o",50,30,12],["o",50,70,12]],
  ["Draw a circle on the left and one on the right.",["o",30,50,12],["o",70,50,12]],
  ["Draw a straight line down for the stem.",["l",50,82,50,98]]
 ]},
 {name:"Little Boat",icon:"⛵",steps:[
  ["Draw a straight line across the top of the boat.",["l",20,66,80,66]],
  ["Draw a curve under the boat, from right to left.",["q",80,66,50,96,20,66]],
  ["Draw a straight line up for the mast.",["l",50,66,50,14]],
  ["Draw a slant line from the top of the mast down to the left.",["l",50,14,24,66]],
  ["Draw a slant line from the top of the mast down to the right.",["l",50,14,76,66]]
 ]},
 {name:"House",icon:"🏠",steps:[
  ["Draw a straight line across for the bottom of the house.",["l",25,82,75,82]],
  ["Draw a straight line up for the right wall.",["l",75,82,75,52]],
  ["Draw a straight line up for the left wall.",["l",25,82,25,52]],
  ["Draw a slant line from the left wall up to the top.",["l",25,52,50,22]],
  ["Draw a slant line from the top down to the right wall.",["l",50,22,75,52]],
  ["Draw two straight lines up for the door.",["l",42,82,42,66],["l",58,82,58,66]],
  ["Draw a straight line across the top of the door.",["l",42,66,58,66]]
 ]},
 {name:"Tree",icon:"🌳",steps:[
  ["Draw two straight lines up for the tree trunk.",["l",44,90,44,56],["l",56,90,56,56]],
  ["Draw a big circle on top of the trunk for the leaves.",["o",50,38,24]],
  ["Draw a straight line across for the ground.",["l",18,90,82,90]]
 ]},
 {name:"Ice Cream",icon:"🍦",steps:[
  ["Draw a big circle at the top for the ice cream.",["o",50,36,22]],
  ["Draw two slant lines down to a point, for the cone.",["l",36,52,50,92],["l",64,52,50,92]],
  ["Draw a small circle on top, for the cherry.",["o",50,8,5]]
 ]},
 {name:"Fish",icon:"🐟",steps:[
  ["Draw a curve for the top of the fish.",["q",22,50,50,18,78,50]],
  ["Draw a curve for the bottom of the fish.",["q",78,50,50,82,22,50]],
  ["Draw two slant lines for the tail.",["l",78,50,92,34],["l",78,50,92,66]],
  ["Draw a small circle for the eye.",["o",34,44,3]]
 ]},
 {name:"Umbrella",icon:"☂️",steps:[
  ["Draw a curve for the top of the umbrella.",["q",12,45,50,-10,88,45]],
  ["Draw a straight line across the bottom edge.",["l",12,45,88,45]],
  ["Draw a straight line down for the handle.",["l",50,17,50,86]],
  ["Draw a small curve at the bottom of the handle.",["q",50,86,36,96,40,80]]
 ]},
 {name:"Kite",icon:"🪁",steps:[
  ["Draw a slant line from the top to the left.",["l",50,10,18,50]],
  ["Draw a slant line from the top to the right.",["l",50,10,82,50]],
  ["Draw a slant line from the left down to the bottom.",["l",18,50,50,90]],
  ["Draw a slant line from the right down to the bottom.",["l",82,50,50,90]],
  ["Draw a straight line across the middle.",["l",18,50,82,50]],
  ["Draw a wiggly curve down for the tail.",["q",50,90,40,96,50,99]]
 ]},
 {name:"Tent",icon:"⛺",steps:[
  ["Draw a slant line up from the bottom left to the top.",["l",12,88,50,14]],
  ["Draw a slant line down from the top to the bottom right.",["l",50,14,88,88]],
  ["Draw a straight line across the bottom.",["l",12,88,88,88]],
  ["Draw two slant lines for the door opening.",["l",38,88,50,56],["l",62,88,50,56]]
 ]}
],
medium:[
 {name:"Church",icon:"⛪",steps:[
  ["Draw a straight line across the bottom of the church.",["l",22,88,78,88]],
  ["Draw two straight lines up for the left and right walls.",["l",22,88,22,50],["l",78,88,78,50]],
  ["Draw a slant line from the left wall up to the roof top.",["l",22,50,50,30]],
  ["Draw a slant line from the roof top down to the right wall.",["l",50,30,78,50]],
  ["Draw two straight lines up from the roof for the tower.",["l",42,36,42,8],["l",58,36,58,8]],
  ["Draw a straight line across the top of the tower.",["l",42,8,58,8]],
  ["Draw two slant lines up to make a pointy top.",["l",42,8,50,2],["l",58,8,50,2]],
  ["Draw two straight lines up for the big door.",["l",44,88,44,72],["l",56,88,56,72]],
  ["Draw a curve across the top of the door.",["q",44,72,50,62,56,72]],
  ["Draw a small circle above the door for a round window.",["o",50,52,5]]
 ]},
 {name:"Temple",icon:"🛕",steps:[
  ["Draw a straight line across for the ground.",["l",10,90,90,90]],
  ["Draw two straight lines up for the pillars.",["l",28,90,28,62],["l",72,90,72,62]],
  ["Draw a straight line across for the floor.",["l",18,62,82,62]],
  ["Draw a curve for the first roof, from left to right.",["q",8,52,50,30,92,52]],
  ["Draw two straight lines up for the upper pillars.",["l",36,52,36,40],["l",64,52,64,40]],
  ["Draw a straight line across for the second floor.",["l",28,40,72,40]],
  ["Draw a curve for the second roof.",["q",20,38,50,16,80,38]],
  ["Draw a straight line up for the top of the temple.",["l",50,27,50,10]],
  ["Draw a small circle on the very top.",["o",50,7,3]]
 ]},
 {name:"Lighthouse",icon:"🗼",steps:[
  ["Draw two slant lines for the tower, leaning in.",["l",38,90,44,30],["l",62,90,56,30]],
  ["Draw a straight line across the bottom of the tower.",["l",38,90,62,90]],
  ["Draw a straight line across the top of the tower.",["l",44,30,56,30]],
  ["Draw a straight line across the middle for a stripe.",["l",41,62,59,62]],
  ["Draw two straight lines up for the lamp room.",["l",44,30,44,20],["l",56,30,56,20]],
  ["Draw a curve for the roof of the lamp room.",["q",44,20,50,6,56,20]],
  ["Draw a small circle for the light.",["o",50,26,4]],
  ["Draw two slant lines for the light beams.",["l",40,26,10,16],["l",60,26,90,16]],
  ["Draw two curvy lines at the bottom for the water.",["q",10,94,30,88,50,94],["q",50,94,70,100,90,94]]
 ]},
 {name:"Rocket",icon:"🚀",steps:[
  ["Draw a curve for the pointy top of the rocket.",["q",40,32,50,0,60,32]],
  ["Draw two straight lines down for the sides.",["l",40,32,40,72],["l",60,32,60,72]],
  ["Draw a straight line across the bottom.",["l",40,72,60,72]],
  ["Draw two slant lines for the left fin.",["l",40,58,28,78],["l",28,78,40,72]],
  ["Draw two slant lines for the right fin.",["l",60,58,72,78],["l",72,78,60,72]],
  ["Draw a circle window in the middle.",["o",50,48,6]],
  ["Draw two slant lines for the fire at the bottom.",["l",44,72,50,94],["l",56,72,50,94]]
 ]},
 {name:"Hot Air Balloon",icon:"🎈",steps:[
  ["Draw a big circle for the balloon.",["o",50,36,26]],
  ["Draw two slant lines down for the ropes.",["l",37,58,42,80],["l",63,58,58,80]],
  ["Draw a straight line across for the top of the basket.",["l",42,80,58,80]],
  ["Draw two slant lines down for the basket sides.",["l",42,80,46,92],["l",58,80,54,92]],
  ["Draw a straight line across for the bottom of the basket.",["l",46,92,54,92]],
  ["Draw a curve for a stripe on the left side.",["q",50,10,36,36,50,62]],
  ["Draw a curve for a stripe on the right side.",["q",50,10,64,36,50,62]]
 ]},
 {name:"Castle",icon:"🏰",steps:[
  ["Draw a straight line across for the bottom of the castle.",["l",14,90,86,90]],
  ["Draw two straight lines up for the outside walls.",["l",14,90,14,50],["l",86,90,86,50]],
  ["Draw a straight line across the top of the wall.",["l",28,50,72,50]],
  ["Draw two straight lines up for the middle tower.",["l",40,90,40,30],["l",60,90,60,30]],
  ["Draw a straight line across the top of the middle tower.",["l",40,30,60,30]],
  ["Draw two straight lines up for the left tower.",["l",14,50,14,30],["l",28,50,28,30]],
  ["Draw a straight line across the top of the left tower.",["l",14,30,28,30]],
  ["Draw two straight lines up for the right tower.",["l",72,50,72,30],["l",86,50,86,30]],
  ["Draw a straight line across the top of the right tower.",["l",72,30,86,30]],
  ["Draw a straight line up for the flag pole.",["l",50,30,50,8]],
  ["Draw a flag with two slant lines.",["l",50,8,62,12],["l",62,12,50,16]],
  ["Draw two straight lines up for the door.",["l",46,90,46,74],["l",54,90,54,74]],
  ["Draw a curve across the top of the door.",["q",46,74,50,66,54,74]]
 ]},
 {name:"Windmill",icon:"🌀",steps:[
  ["Draw two slant lines going up for the tower, leaning in.",["l",38,92,44,40],["l",62,92,56,40]],
  ["Draw a straight line across the top of the tower.",["l",44,40,56,40]],
  ["Draw a straight line across the middle for a window.",["l",41,66,59,66]],
  ["Draw a circle at the top for the middle.",["o",50,36,5]],
  ["Draw a long slant line through the middle.",["l",22,14,78,58]],
  ["Draw another long slant line crossing it.",["l",78,14,22,58]],
  ["Draw two straight lines up for the door.",["l",46,92,46,80],["l",54,92,54,80]],
  ["Draw a straight line across the top of the door.",["l",46,80,54,80]]
 ]},
 {name:"Bus",icon:"🚌",steps:[
  ["Draw a straight line across for the bottom of the bus.",["l",12,80,88,80]],
  ["Draw a straight line up for the back of the bus.",["l",12,80,12,30]],
  ["Draw a straight line across for the top of the bus.",["l",12,30,70,30]],
  ["Draw a slant line down for the front window.",["l",70,30,88,60]],
  ["Draw a straight line down for the front of the bus.",["l",88,60,88,80]],
  ["Draw a square window with two straight lines.",["l",22,40,40,40],["l",40,40,40,54]],
  ["Draw the other two sides of the window.",["l",40,54,22,54],["l",22,54,22,40]],
  ["Draw a second window on the right.",["l",48,40,64,40],["l",64,40,64,54]],
  ["Draw the bottom and left side of the second window.",["l",64,54,48,54],["l",48,54,48,40]],
  ["Draw a circle for the back wheel.",["o",26,82,8]],
  ["Draw a circle for the front wheel.",["o",74,82,8]]
 ]},
 {name:"Sailing Ship",icon:"🚢",steps:[
  ["Draw a straight line across the top of the ship.",["l",14,66,86,66]],
  ["Draw a curve under the ship, from right to left.",["q",86,66,50,96,14,66]],
  ["Draw a straight line up for the first mast.",["l",36,66,36,14]],
  ["Draw a straight line up for the second mast.",["l",66,66,66,22]],
  ["Draw two slant lines for the first sail.",["l",36,14,16,60],["l",16,60,36,60]],
  ["Draw two slant lines for the second sail.",["l",66,22,86,60],["l",86,60,66,60]],
  ["Draw a small flag at the top of the mast.",["l",36,14,46,18],["l",46,18,36,22]],
  ["Draw a wave curve in the water.",["q",6,92,22,84,38,92]]
 ]},
 {name:"Pyramid",icon:"🔺",steps:[
  ["Draw a slant line up from the bottom left to the top.",["l",10,88,50,18]],
  ["Draw a slant line down from the top to the bottom right.",["l",50,18,90,88]],
  ["Draw a straight line across the bottom.",["l",10,88,90,88]],
  ["Draw a straight line across for the first row of blocks.",["l",25,62,75,62]],
  ["Draw a straight line across for the next row of blocks.",["l",37,40,63,40]],
  ["Draw a circle for the sun in the corner.",["o",82,18,7]]
 ]}
],
large:[
 {name:"Dragon",icon:"🐉",steps:[
  ["Draw a curve for the top of the dragon's back.",["q",26,58,50,34,76,52]],
  ["Draw a curve for the belly, under the body.",["q",76,52,52,72,26,58]],
  ["Draw a curve up for the top of the neck.",["q",28,50,18,40,14,26]],
  ["Draw the top of the head and the nose.",["l",14,26,4,26],["l",4,26,6,34]],
  ["Draw the jaw, going back to the neck.",["l",6,34,20,36]],
  ["Draw a curve for the chest.",["q",20,36,26,46,26,58]],
  ["Draw a slant line up for the front edge of the wing.",["l",44,38,62,10]],
  ["Draw a slant line down for the back edge of the wing.",["l",62,10,76,46]],
  ["Draw a straight line to close the bottom of the wing.",["l",76,46,44,38]],
  ["Draw two small slant lines for spikes on the back.",["l",44,46,40,38],["l",58,44,54,36]],
  ["Draw a curve for the long tail.",["q",76,52,92,62,97,46]],
  ["Draw two straight lines down for the front leg.",["l",34,56,32,80],["l",32,80,42,80]],
  ["Draw two straight lines down for the back leg.",["l",64,52,66,80],["l",66,80,76,80]],
  ["Draw a small circle for the eye.",["o",11,30,2]]
 ]},
 {name:"Pagoda Temple",icon:"🏯",steps:[
  ["Draw a straight line across for the ground.",["l",8,92,92,92]],
  ["Draw two straight lines up for the first floor pillars.",["l",26,92,26,66],["l",74,92,74,66]],
  ["Draw a straight line across for the first floor.",["l",16,66,84,66]],
  ["Draw a curve for the first roof.",["q",6,56,50,34,94,56]],
  ["Draw two straight lines up for the second floor pillars.",["l",34,56,34,40],["l",66,56,66,40]],
  ["Draw a straight line across for the second floor.",["l",26,40,74,40]],
  ["Draw a curve for the second roof.",["q",20,38,50,14,80,38]],
  ["Draw a straight line across for the top floor.",["l",38,26,62,26]],
  ["Draw a curve for the top roof.",["q",32,22,50,2,68,22]],
  ["Draw a straight line up for the top spire.",["l",50,12,50,4]],
  ["Draw two straight lines for the door.",["l",44,92,44,78],["l",56,92,56,78]],
  ["Draw a straight line across the top of the door.",["l",44,78,56,78]]
 ]},
 {name:"Cathedral",icon:"🏛️",steps:[
  ["Draw a straight line across for the bottom of the cathedral.",["l",14,92,86,92]],
  ["Draw two straight lines up for the outside walls.",["l",14,92,14,50],["l",86,92,86,50]],
  ["Draw two straight lines up for the left tower.",["l",14,50,14,18],["l",30,50,30,18]],
  ["Draw a straight line across the top of the left tower.",["l",14,18,30,18]],
  ["Draw two straight lines up for the right tower.",["l",70,50,70,18],["l",86,50,86,18]],
  ["Draw a straight line across the top of the right tower.",["l",70,18,86,18]],
  ["Draw two slant lines up for the left tower's pointy roof.",["l",14,18,22,4],["l",22,4,30,18]],
  ["Draw two slant lines up for the right tower's pointy roof.",["l",70,18,78,4],["l",78,4,86,18]],
  ["Draw two slant lines for the roof in the middle.",["l",30,50,50,34],["l",50,34,70,50]],
  ["Draw a circle for the big round window.",["o",50,64,7]],
  ["Draw two straight lines up for the door.",["l",44,92,44,80],["l",56,92,56,80]],
  ["Draw a curve across the top of the door.",["q",44,80,50,72,56,80]]
 ]},
 {name:"Steam Train",icon:"🚂",steps:[
  ["Draw a straight line across for the bottom of the train.",["l",8,80,70,80]],
  ["Draw two straight lines up for the back of the cab.",["l",8,80,8,30],["l",34,80,34,30]],
  ["Draw a straight line across the top of the cab.",["l",8,30,34,30]],
  ["Draw a straight line across the top of the engine.",["l",34,52,70,52]],
  ["Draw a straight line down for the front of the engine.",["l",70,52,70,80]],
  ["Draw two straight lines up for the chimney.",["l",54,52,54,38],["l",62,52,62,38]],
  ["Draw a straight line across the top of the chimney.",["l",54,38,62,38]],
  ["Draw a square window on the cab.",["l",14,40,26,40],["l",26,40,26,52]],
  ["Draw two circles for the wheels.",["o",20,84,6],["o",56,84,6]],
  ["Draw a circle for the front wheel.",["o",66,84,5]],
  ["Draw a circle of smoke above the chimney.",["o",60,22,5]],
  ["Draw another smoke circle.",["o",74,14,6]]
 ]},
 {name:"Airplane",icon:"✈️",steps:[
  ["Draw a curve for the top of the plane's body.",["q",14,44,50,30,90,50]],
  ["Draw a curve for the bottom of the body.",["q",90,50,50,60,14,50]],
  ["Draw a slant line for the big wing, going down.",["l",56,46,38,76]],
  ["Draw a slant line for the wing's back edge.",["l",38,76,64,50]],
  ["Draw a slant line for the tail fin.",["l",16,46,6,26]],
  ["Draw a slant line down for the back of the tail fin.",["l",6,26,22,44]],
  ["Draw two small circles for the windows.",["o",60,44,3],["o",72,45,3]],
  ["Draw a straight line up and down for the propeller.",["l",92,40,92,60]],
  ["Draw two straight lines down for the wheel stands.",["l",40,54,40,66],["l",56,52,56,66]],
  ["Draw two circles for the wheels.",["o",40,68,4],["o",56,68,4]],
  ["Draw a straight line across for the ground.",["l",6,76,94,76]]
 ]},
 {name:"Palace",icon:"👑",steps:[
  ["Draw a straight line across for the ground.",["l",8,90,92,90]],
  ["Draw two straight lines up for the outside walls.",["l",8,90,8,56],["l",92,90,92,56]],
  ["Draw a straight line across the top of the walls.",["l",8,56,92,56]],
  ["Draw two straight lines up for the big middle part.",["l",36,56,36,30],["l",64,56,64,30]],
  ["Draw a curve for the big dome.",["q",36,30,50,-4,64,30]],
  ["Draw a straight line up for the top of the dome.",["l",50,13,50,6]],
  ["Draw two straight lines up for the left tower.",["l",16,56,16,40],["l",28,56,28,40]],
  ["Draw a curve for the left tower's top.",["q",16,40,22,26,28,40]],
  ["Draw two straight lines up for the right tower.",["l",72,56,72,40],["l",84,56,84,40]],
  ["Draw a curve for the right tower's top.",["q",72,40,78,26,84,40]],
  ["Draw two straight lines for the big door.",["l",44,90,44,72],["l",56,90,56,72]],
  ["Draw a curve across the top of the door.",["q",44,72,50,64,56,72]],
  ["Draw two small circles for the windows.",["o",22,70,3],["o",78,70,3]]
 ]},
 {name:"Cruise Ship",icon:"🛳️",steps:[
  ["Draw a curve for the bottom of the ship.",["q",6,60,50,92,94,60]],
  ["Draw a straight line across the top of the ship.",["l",6,60,94,60]],
  ["Draw two straight lines up for the first deck.",["l",18,60,18,46],["l",82,60,82,46]],
  ["Draw a straight line across the first deck.",["l",18,46,82,46]],
  ["Draw two straight lines up for the second deck.",["l",28,46,28,34],["l",72,46,72,34]],
  ["Draw a straight line across the second deck.",["l",28,34,72,34]],
  ["Draw two straight lines up for the top deck.",["l",40,34,40,22],["l",60,34,60,22]],
  ["Draw a straight line across the top deck.",["l",40,22,60,22]],
  ["Draw two circles for windows on the first deck.",["o",28,53,3],["o",40,53,3]],
  ["Draw two more windows on the first deck.",["o",54,53,3],["o",68,53,3]],
  ["Draw two windows on the second deck.",["o",38,40,3],["o",50,40,3]],
  ["Draw two straight lines up for the funnel.",["l",46,22,46,10],["l",56,22,56,10]],
  ["Draw a straight line across the top of the funnel.",["l",46,10,56,10]]
 ]},
 {name:"Giraffe",icon:"🦒",steps:[
  ["Draw a straight line across for the back.",["l",24,50,64,50]],
  ["Draw two straight lines down for the body sides.",["l",24,50,24,66],["l",64,50,64,66]],
  ["Draw a straight line across for the belly.",["l",24,66,64,66]],
  ["Draw two straight lines down for the back legs.",["l",28,66,28,90],["l",36,66,36,90]],
  ["Draw two straight lines down for the front legs.",["l",52,66,52,90],["l",60,66,60,90]],
  ["Draw two slant lines up for the long neck.",["l",60,50,68,14],["l",64,50,74,14]],
  ["Draw a circle for the head.",["o",78,12,6]],
  ["Draw two small lines for the horns.",["l",74,6,73,1],["l",82,6,83,1]],
  ["Draw two circles for the spots.",["o",36,58,3],["o",50,56,3]],
  ["Draw a straight line for the tail.",["l",24,50,16,60]],
  ["Draw a small circle for a spot on the neck.",["o",68,30,3]]
 ]},
 {name:"Tall City",icon:"🏙️",steps:[
  ["Draw a straight line across for the ground.",["l",6,92,94,92]],
  ["Draw two straight lines for the first building's top and side.",["l",8,92,8,40],["l",8,40,30,40]],
  ["Draw a straight line down for the right side of the first building.",["l",30,40,30,92]],
  ["Draw two straight lines for the tall building.",["l",36,92,36,14],["l",36,14,58,14]],
  ["Draw a straight line down for the right side of the tall building.",["l",58,14,58,92]],
  ["Draw two straight lines for the third building.",["l",64,92,64,56],["l",64,56,90,56]],
  ["Draw a straight line down for the right side of the third building.",["l",90,56,90,92]],
  ["Draw two straight windows across the tall building.",["l",42,26,52,26],["l",42,40,52,40]],
  ["Draw two more straight windows.",["l",42,54,52,54],["l",42,68,52,68]],
  ["Draw two straight windows on the third building.",["l",70,66,84,66],["l",70,78,84,78]],
  ["Draw a straight line up for the antenna.",["l",47,14,47,4]]
 ]},
 {name:"Fairy Castle",icon:"✨",steps:[
  ["Draw a straight line across for the ground.",["l",6,92,94,92]],
  ["Draw two straight lines up for the outside walls.",["l",10,92,10,50],["l",90,92,90,50]],
  ["Draw a straight line across the top of the walls.",["l",24,50,40,50],["l",60,50,76,50]],
  ["Draw two straight lines up for the left tower.",["l",10,50,10,30],["l",24,50,24,30]],
  ["Draw two straight lines up for the right tower.",["l",76,50,76,30],["l",90,50,90,30]],
  ["Draw a straight line across the top of the left tower.",["l",10,30,24,30]],
  ["Draw a straight line across the top of the right tower.",["l",76,30,90,30]],
  ["Draw two straight lines up for the middle tower.",["l",40,50,40,14],["l",60,50,60,14]],
  ["Draw a straight line across the top of the middle tower.",["l",40,14,60,14]],
  ["Draw two slant lines for the left tower's pointy roof.",["l",10,30,17,12],["l",17,12,24,30]],
  ["Draw two slant lines for the right tower's pointy roof.",["l",76,30,83,12],["l",83,12,90,30]],
  ["Draw two slant lines for the middle tower's pointy roof.",["l",40,14,50,2],["l",50,2,60,14]],
  ["Draw two straight lines up for the door.",["l",46,92,46,76],["l",54,92,54,76]],
  ["Draw a curve across the top of the door.",["q",46,76,50,68,54,76]],
  ["Draw a circle for the round window.",["o",50,36,4]],
  ["Draw two circles for the small windows.",["o",17,62,3],["o",83,62,3]]
 ]}
]
};

