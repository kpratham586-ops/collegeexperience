document.addEventListener("DOMContentLoaded", function () {

/* =========================
COLLEGE DATABASE
========================= */

const colleges = [

/* IIT */

{ name:"IIT Delhi", city:"New Delhi", state:"Delhi", type:"IIT", rating:"4.8", image:"iit-delhi.jpg", featured:true, trending:true },

{ name:"IIT Bombay", city:"Mumbai", state:"Maharashtra", type:"IIT", rating:"4.9", image:"college-bg.jpg", featured:true, trending:true },

{ name:"IIT Madras", city:"Chennai", state:"Tamil Nadu", type:"IIT", rating:"4.8", image:"college-bg.jpg", featured:true },

{ name:"IIT Kanpur", city:"Kanpur", state:"Uttar Pradesh", type:"IIT", rating:"4.7", image:"college-bg.jpg" },

{ name:"IIT Kharagpur", city:"Kharagpur", state:"West Bengal", type:"IIT", rating:"4.7", image:"college-bg.jpg" },

{ name:"IIT Roorkee", city:"Roorkee", state:"Uttarakhand", type:"IIT", rating:"4.6", image:"college-bg.jpg" },

{ name:"IIT Guwahati", city:"Guwahati", state:"Assam", type:"IIT", rating:"4.6", image:"college-bg.jpg" },

{ name:"IIT Hyderabad", city:"Hyderabad", state:"Telangana", type:"IIT", rating:"4.5", image:"college-bg.jpg" },

{ name:"IIT BHU", city:"Varanasi", state:"Uttar Pradesh", type:"IIT", rating:"4.6", image:"college-bg.jpg" },

{ name:"IIT Indore", city:"Indore", state:"Madhya Pradesh", type:"IIT", rating:"4.5", image:"college-bg.jpg" },

/* NIT */

{ name:"NIT Trichy", city:"Tiruchirappalli", state:"Tamil Nadu", type:"NIT", rating:"4.7", image:"college-bg.jpg", featured:true },

{ name:"NIT Surathkal", city:"Mangalore", state:"Karnataka", type:"NIT", rating:"4.6", image:"college-bg.jpg" },

{ name:"NIT Warangal", city:"Warangal", state:"Telangana", type:"NIT", rating:"4.6", image:"college-bg.jpg" },

{ name:"NIT Calicut", city:"Calicut", state:"Kerala", type:"NIT", rating:"4.4", image:"college-bg.jpg" },

{ name:"NIT Rourkela", city:"Rourkela", state:"Odisha", type:"NIT", rating:"4.5", image:"college-bg.jpg" },

{ name:"NIT Durgapur", city:"Durgapur", state:"West Bengal", type:"NIT", rating:"4.3", image:"college-bg.jpg" },

{ name:"NIT Allahabad", city:"Prayagraj", state:"Uttar Pradesh", type:"NIT", rating:"4.5", image:"college-bg.jpg" },

{ name:"NIT Jaipur", city:"Jaipur", state:"Rajasthan", type:"NIT", rating:"4.3", image:"college-bg.jpg" },

/* IIIT */

{ name:"IIIT Hyderabad", city:"Hyderabad", state:"Telangana", type:"IIIT", rating:"4.8", image:"college-bg.jpg", featured:true },

{ name:"IIIT Delhi", city:"New Delhi", state:"Delhi", type:"IIIT", rating:"4.5", image:"college-bg.jpg" },

{ name:"IIIT Bangalore", city:"Bangalore", state:"Karnataka", type:"IIIT", rating:"4.5", image:"college-bg.jpg" },

{ name:"IIIT Allahabad", city:"Prayagraj", state:"Uttar Pradesh", type:"IIIT", rating:"4.4", image:"college-bg.jpg" },

{ name:"IIIT Lucknow", city:"Lucknow", state:"Uttar Pradesh", type:"IIIT", rating:"4.3", image:"college-bg.jpg" },

/* UNIVERSITIES */

{ name:"Delhi University", city:"Delhi", state:"Delhi", type:"University", rating:"4.4", image:"college-bg.jpg" },

{ name:"Jawaharlal Nehru University", city:"Delhi", state:"Delhi", type:"University", rating:"4.5", image:"college-bg.jpg" },

{ name:"Jamia Millia Islamia", city:"Delhi", state:"Delhi", type:"University", rating:"4.3", image:"college-bg.jpg" },

{ name:"Banaras Hindu University", city:"Varanasi", state:"Uttar Pradesh", type:"University", rating:"4.5", image:"college-bg.jpg", trending:true },

{ name:"Aligarh Muslim University", city:"Aligarh", state:"Uttar Pradesh", type:"University", rating:"4.3", image:"college-bg.jpg" },

{ name:"University of Hyderabad", city:"Hyderabad", state:"Telangana", type:"University", rating:"4.4", image:"college-bg.jpg" },

{ name:"Anna University", city:"Chennai", state:"Tamil Nadu", type:"University", rating:"4.2", image:"college-bg.jpg" },

/* PRIVATE */

{ name:"VIT Vellore", city:"Vellore", state:"Tamil Nadu", type:"Private", rating:"4.2", image:"college-bg.jpg", trending:true },

{ name:"SRM University", city:"Chennai", state:"Tamil Nadu", type:"Private", rating:"4.0", image:"college-bg.jpg" },

{ name:"Manipal University", city:"Manipal", state:"Karnataka", type:"Private", rating:"4.2", image:"college-bg.jpg" },

{ name:"Amity University", city:"Noida", state:"Uttar Pradesh", type:"Private", rating:"3.9", image:"college-bg.jpg" },

{ name:"BITS Pilani", city:"Pilani", state:"Rajasthan", type:"Private", rating:"4.8", image:"college-bg.jpg", featured:true },

{ name:"Lovely Professional University", city:"Phagwara", state:"Punjab", type:"Private", rating:"4.0", image:"college-bg.jpg" },

{ name:"Chandigarh University", city:"Chandigarh", state:"Punjab", type:"Private", rating:"4.1", image:"college-bg.jpg" },

{ name:"KIIT University", city:"Bhubaneswar", state:"Odisha", type:"Private", rating:"4.1", image:"college-bg.jpg" },

{ name:"Shiv Nadar University", city:"Greater Noida", state:"Uttar Pradesh", type:"Private", rating:"4.2", image:"college-bg.jpg" },

{ name:"Ashoka University", city:"Sonipat", state:"Haryana", type:"Private", rating:"4.4", image:"college-bg.jpg" }

];

/* =========================
ELEMENTS
========================= */

const collegeList = document.getElementById("collegeList");
const searchInput = document.getElementById("searchInput");

/* RESULT COUNT */

const resultCount = document.createElement("div");

resultCount.style.maxWidth = "1200px";
resultCount.style.margin = "0 auto";
resultCount.style.padding = "0 20px";
resultCount.style.fontWeight = "700";
resultCount.style.color = "rgba(255,255,255,0.7)";
resultCount.style.fontSize = "15px";

document.querySelector(".college-list")
.before(resultCount);

/* =========================
DISPLAY FUNCTION
========================= */

function displayColleges(list){

collegeList.innerHTML = "";

resultCount.innerHTML =
`Showing <span style="color:#7dd3fc;">${list.length}</span> colleges`;

if(list.length === 0){

collegeList.innerHTML = `
<div class="no-college">

<h2>No College Found</h2>

<p>
Try searching another college name, city,
state or type.
</p>

</div>
`;

return;

}

list.forEach(function(college,index){

const card = document.createElement("div");

card.className = "college-card";

card.style.animation =
`fadeUp 0.7s ease forwards`;

card.style.animationDelay =
`${index * 0.05}s`;

let featuredBadge = "";

if(college.featured){

featuredBadge = `
<div style="
position:absolute;
top:18px;
left:18px;
padding:8px 14px;
border-radius:50px;
background:linear-gradient(135deg,#f59e0b,#f97316);
font-size:11px;
font-weight:900;
color:white;
z-index:10;
box-shadow:0 10px 25px rgba(249,115,22,0.35);
">
🔥 Featured
</div>
`;

}

let trendingBadge = "";

if(college.trending){

trendingBadge = `
<div style="
position:absolute;
top:18px;
right:18px;
padding:8px 14px;
border-radius:50px;
background:linear-gradient(135deg,#22c55e,#16a34a);
font-size:11px;
font-weight:900;
color:white;
z-index:10;
box-shadow:0 10px 25px rgba(34,197,94,0.35);
">
📈 Trending
</div>
`;

}

card.innerHTML = `

<div style="position:relative;">

${featuredBadge}

${trendingBadge}

<div
class="college-image"
style="background-image:url('${college.image}')">
</div>

</div>

<div class="college-content">

<div class="college-top">

<span class="college-type">
${college.type}
</span>

<span class="college-rating">
⭐ ${college.rating}
</span>

</div>

<h3>${college.name}</h3>

<p class="college-location">
📍 ${college.city}, ${college.state}
</p>

<div style="
margin-bottom:18px;
display:flex;
gap:10px;
flex-wrap:wrap;
">

<span style="
padding:8px 12px;
border-radius:50px;
background:rgba(255,255,255,0.08);
font-size:12px;
font-weight:700;
">
Campus Life
</span>

<span style="
padding:8px 12px;
border-radius:50px;
background:rgba(255,255,255,0.08);
font-size:12px;
font-weight:700;
">
Placements
</span>

<span style="
padding:8px 12px;
border-radius:50px;
background:rgba(255,255,255,0.08);
font-size:12px;
font-weight:700;
">
Hostel
</span>

</div>

<div class="college-buttons">

<a href="college.html?name=${encodeURIComponent(college.name)}">
View Details
</a>

<a href="reviews.html?college=${encodeURIComponent(college.name)}">
Reviews
</a>

</div>

</div>
`;

collegeList.appendChild(card);

});

}

/* =========================
INITIAL DISPLAY
========================= */

displayColleges(colleges);

/* =========================
SEARCH
========================= */

searchInput.addEventListener("keyup", function(){

let value =
searchInput.value.toLowerCase().trim();

let filtered =
colleges.filter(function(college){

return (

college.name.toLowerCase().includes(value) ||

college.city.toLowerCase().includes(value) ||

college.state.toLowerCase().includes(value) ||

college.type.toLowerCase().includes(value)

);

});

displayColleges(filtered);

});

/* =========================
POPULAR SEARCHES
========================= */

const popularSearches =
["IIT","NIT","IIIT","Delhi","Mumbai","Private"];

const searchContainer =
document.querySelector(".search-area");

const popularBox =
document.createElement("div");

popularBox.style.marginTop = "18px";
popularBox.style.display = "flex";
popularBox.style.flexWrap = "wrap";
popularBox.style.gap = "12px";

popularSearches.forEach(function(item){

const btn =
document.createElement("button");

btn.innerText = item;

btn.style.padding = "10px 16px";
btn.style.border = "none";
btn.style.borderRadius = "50px";
btn.style.background = "rgba(255,255,255,0.08)";
btn.style.color = "white";
btn.style.cursor = "pointer";
btn.style.fontWeight = "700";
btn.style.transition = "0.3s";

btn.addEventListener("mouseenter", function(){

btn.style.transform = "translateY(-3px)";
btn.style.background =
"linear-gradient(135deg,#38bdf8,#6366f1)";

});

btn.addEventListener("mouseleave", function(){

btn.style.transform = "translateY(0)";
btn.style.background =
"rgba(255,255,255,0.08)";

});

btn.addEventListener("click", function(){

searchInput.value = item;

const event = new Event("keyup");

searchInput.dispatchEvent(event);

});

popularBox.appendChild(btn);

});

searchContainer.appendChild(popularBox);

});