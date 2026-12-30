export interface JourneyIdea {
  slug:string; title:string; theme:'Highlands'|'Coast'|'Waterways'; days:number; summary:string;
  route:string[]; image:string; imageAlt:string; imageCaption:string;
  stages:Array<{day:number;title:string;description:string;overnight:string|null}>;
  guideSlugs:string[]; notes:string[];
}
const picture=(name:string)=>`/images/travel/${name}-1600.webp`;
export const journeyIdeas:JourneyIdea[]=[
 {
 slug:'hill-country-lakes-and-waterfalls',title:'Tea country, waterfalls & Nuwara Eliya',theme:'Highlands',days:3,
 summary:'A three-day road journey through Hatton and Talawakelle, with a Nuwara Eliya base and a choice between a park walk and a gentler final morning.',
 route:['Pita Kotte','Hatton','Talawakelle','Nuwara Eliya','Pita Kotte'],image:picture('tea-country-waterfall'),imageAlt:'A waterfall among tea-covered slopes',imageCaption:'Tea-country scenery from the supplied travel collection; the waterfall’s exact location is unconfirmed.',
 stages:[
 {day:1,title:'Pita Kotte to Nuwara Eliya via tea country',description:'Set off for Hatton and Talawakelle. Discuss public viewpoints for Devon Falls and St. Clair’s Falls along your chosen road, then continue to Nuwara Eliya. Keep stops short enough to allow an unhurried check-in and evening meal.',overnight:'Nuwara Eliya'},
 {day:2,title:'Gregory Lake and a confirmed tea visit',description:'Plan a relaxed morning in Nuwara Eliya and a visit to Gregory Lake. Add a tea venue only after checking current visitor access. Any boat activity is optional and booked separately according to conditions and the group’s preference.',overnight:'Nuwara Eliya'},
 {day:3,title:'Choose the pace, then return',description:'For a gentler finish, take a short town or lakeside morning and return to Pita Kotte. An early Horton Plains excursion is an alternative only if the group is comfortable with the walking and a longer return day. If the park is a priority, the four-day itinerary gives it more room.',overnight:null}],
 guideSlugs:['hatton-talawakelle-waterfalls-guide','nuwara-eliya-gregory-lake-guide','horton-plains-bakers-falls-guide'],notes:['Two nights in Nuwara Eliya; accommodation is arranged in the quote.','The park option makes Day 3 a long day and is not paired with a fixed flight connection.','Confirm public viewpoints, tea visits, tickets, driver waiting, and final drop-off.']
 },
 {
 slug:'kandy-nuwara-eliya-horton-plains',title:'Kandy & the highlands, with time to walk',theme:'Highlands',days:4,
 summary:'A four-day route with one night in Kandy and two in Nuwara Eliya, leaving a dedicated morning for Horton Plains and a separate return day.',
 route:['Pita Kotte','Kandy','Nuwara Eliya','Horton Plains','Nuwara Eliya','Pita Kotte'],image:picture('highland-grassland'),imageAlt:'Highland grasslands beneath a cloudy sky',imageCaption:'Highland grassland in the supplied collection; its exact viewpoint has not been tagged.',
 stages:[
 {day:1,title:'Travel to Kandy',description:'Drive to Kandy and settle in. Arrange a Temple of the Tooth visit around the group’s interests and current visitor instructions. Leave room for the city and for worship rather than promising a particular ceremony or viewing.',overnight:'Kandy'},
 {day:2,title:'Kandy to Nuwara Eliya',description:'Continue into the hill country with agreed tea-country stops. Confirm any tea venue visit separately. Finish with a modest Nuwara Eliya outing or simply an early check-in, ready for the next morning.',overnight:'Nuwara Eliya'},
 {day:3,title:'Horton Plains and a restful afternoon',description:'Make an early park transfer if access and conditions allow. Choose a permitted walking route appropriate for the group, which may include Baker’s Falls and World’s End. Return to the same accommodation afterward; clear views are not guaranteed.',overnight:'Nuwara Eliya'},
 {day:4,title:'Gregory Lake or town time, then return',description:'Use the morning for a short lake or town visit if time allows, then return to Pita Kotte. Confirm the final pickup and drop-off addresses and leave flexibility for the road journey.',overnight:null}],
 guideSlugs:['kandy-temple-visit-guide','horton-plains-bakers-falls-guide','nuwara-eliya-gregory-lake-guide'],notes:['One night in Kandy and two in Nuwara Eliya.','Discuss the full walking distance before choosing the Horton Plains route.','Park admission, guide services, tea visits, accommodation, and meals need a written inclusion list.']
 },
 {
 slug:'weligama-mirissa-coastal-break',title:'Weligama & Mirissa without changing hotels',theme:'Coast',days:3,
 summary:'A two-night Weligama base with time for a surf lesson, a Mirissa outing, or an optional offshore trip selected around actual conditions.',
 route:['Pita Kotte','Weligama','Mirissa','Weligama','Pita Kotte'],image:picture('palms-above-the-coast'),imageAlt:'Coconut palms on a headland above the ocean',imageCaption:'A supplied coastal photograph. The exact headland in this image has not been confirmed.',
 stages:[
 {day:1,title:'Head to Weligama and settle in',description:'Travel to Weligama, check in, and leave the rest of the day for the beach or a meal. If a surf lesson is important, discuss a suitable session with an instructor rather than placing a fixed lesson immediately after the road transfer.',overnight:'Weligama'},
 {day:2,title:'Choose a surf day or a Mirissa outing',description:'Select one main activity: a surf lesson in Weligama, a Mirissa village and Coconut Tree Hill visit, or a separately booked whale-watching outing. Keep timing flexible around instruction, local access, and sea conditions. Return to the same base.',overnight:'Weligama'},
 {day:3,title:'A relaxed morning and the journey home',description:'Take time for breakfast and a shoreline stop, then return to Pita Kotte. If you want Galle Fort as well, agree the extra stop and allow proper time for its walking visit rather than squeezing it around a fixed arrival deadline.',overnight:null}],
 guideSlugs:['weligama-surf-and-beach-guide','mirissa-coconut-tree-hill-guide','mirissa-whale-watching-responsible-guide'],notes:['Two nights in Weligama; Mirissa is a day-out option.','Surf lessons and boat excursions are optional services, not automatic inclusions.','No guaranteed ocean conditions or wildlife sightings.']
 },
 {
 slug:'balapitiya-madu-ganga-day-trip',title:'A Balapitiya wetland day on Madu Ganga',theme:'Waterways',days:1,
 summary:'A dedicated day trip from Pita Kotte to Balapitiya, centered on one carefully selected boat outing rather than a rushed coastal checklist.',
 route:['Pita Kotte','Balapitiya / Madu Ganga','Pita Kotte'],image:picture('palm-lined-waterway'),imageAlt:'A boat on a palm-lined tropical waterway',imageCaption:'A waterway in the supplied travel collection; this photo is not location-verified as Madu Ganga.',
 stages:[{day:1,title:'Pita Kotte to the Balapitiya boarding point and back',description:'Travel to the exact boarding point agreed with your boat operator in Balapitiya. Take the selected wetland outing with its route, lifejackets, optional stops, and price confirmed. Allow a meal break before returning to Pita Kotte. Add a short coastal stop only if the boat timing, weather, and return schedule leave enough room.',overnight:null}],
 guideSlugs:['madu-ganga-balapitiya-boat-guide','planning-a-local-vehicle-hire'],notes:['No overnight stay.','This route is for Madu Ganga at Balapitiya, not the Bentota River.','Road transfer, boat costs, waiting, tolls, and optional stops should be quoted separately.']
 },
 {
 slug:'hikkaduwa-and-galle-fort',title:'Hikkaduwa coast & a proper Galle Fort visit',theme:'Coast',days:2,
 summary:'A two-day coastal route with one night in Galle, keeping reef activities optional and giving the fort a separate walking visit.',
 route:['Pita Kotte','Hikkaduwa','Galle','Pita Kotte'],image:picture('clear-water-snorkelling'),imageAlt:'A snorkeller in turquoise coastal water',imageCaption:'A supplied snorkeling photo; its exact coast is not recorded.',
 stages:[
 {day:1,title:'Hikkaduwa first, then continue to Galle',description:'Travel to Hikkaduwa for a beach visit. If snorkeling or a boat outing is requested, confirm conditions, supervision, equipment, and price with the operator. Keep a shore-based alternative. Continue to Galle for the night rather than trying to add a full fort walk after every water activity.',overnight:'Galle'},
 {day:2,title:'Explore Galle Fort and return',description:'Plan a manageable walk through Galle’s old town and fortifications, with a guide if requested. Agree the walking length, meal break, vehicle pickup point, and return schedule. Travel back to Pita Kotte after the visit.',overnight:null}],
 guideSlugs:['hikkaduwa-reef-snorkelling-guide','galle-fort-day-trip-guide'],notes:['One night in Galle.','A heritage visit and a water activity need different clothing, timing, and meeting arrangements.','Tickets, activity operators, accommodation, and guide fees are confirmed in the quote.']
 },
 {
 slug:'south-coast-seven-day-route',title:'Seven days along the south coast',theme:'Coast',days:7,
 summary:'A six-night coastal outline with two nights each in Matara, Hiriketiya, and Weligama, plus a Galle Fort visit and time between transfers.',
 route:['Airport / Pita Kotte','Matara','Hiriketiya','Weligama','Galle Fort','Airport / agreed destination'],image:picture('surfer-on-green-wave'),imageAlt:'A surfer on a green coastal wave',imageCaption:'Surfing from the supplied travel collection; the break is unidentified.',
 stages:[
 {day:1,title:'Arrival pickup and transfer to Matara',description:'Meet at the confirmed airport or local pickup point and continue to Matara. Tailor the day to the actual arrival time and leave room to settle in.',overnight:'Matara'},
 {day:2,title:'A local day in and around Matara',description:'Keep this day for your agreed local interests, meals, and rest. Share any specific stops with the team so the route and vehicle hours can be quoted clearly.',overnight:'Matara'},
 {day:3,title:'Move to Hiriketiya',description:'Transfer to the Hiriketiya area near Dickwella and check in. Keep beach time dependent on local conditions and choose a practical pickup arrangement around the accommodation.',overnight:'Hiriketiya'},
 {day:4,title:'Stay with the coast',description:'Use a full day for rest, a local outing, or an independently arranged activity suited to the group. A surf lesson requires a confirmed instructor and suitable conditions; it is not included by default.',overnight:'Hiriketiya'},
 {day:5,title:'Continue to Weligama',description:'Travel to Weligama and settle into the final base. Discuss any board transport, luggage, or accommodation-access needs before choosing the vehicle.',overnight:'Weligama'},
 {day:6,title:'A dedicated Galle Fort outing',description:'Visit Galle Fort with time for its old-town streets and a manageable heritage walk. Confirm guide arrangements if requested, then return to Weligama for the final night.',overnight:'Weligama'},
 {day:7,title:'Departure transfer',description:'Continue to the confirmed airport or final destination. Schedule the pickup around the actual flight and airline guidance, allowing for the road journey. A final-day sightseeing detour is agreed only if timing permits.',overnight:null}],
 guideSlugs:['weligama-surf-and-beach-guide','mirissa-coconut-tree-hill-guide','galle-fort-day-trip-guide','bandaranaike-airport-transfer-guide'],notes:['Two nights Matara, two Hiriketiya, two Weligama.','This is an undated itinerary idea, not a reuse of a past customer’s price or booking.','Ask for a route-specific written quote covering vehicle, kilometer allowance, additional kilometers, driver arrangements, tolls, parking, and final transfers.']
 }
];
