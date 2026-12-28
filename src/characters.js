const people = [
  ["Miguel Santos","Main family","Male",172,"#B9784F","#17120F","black tee","black pants"],
  ["Althea Reyes","Main family","Female",163,"#D49A70"," #211710","white tee","blue jeans"],
  ["Nico Santos","Siblings","Male",132,"#C98B62","#17120F","yellow tee","shorts"],
  ["Mika Santos","Siblings","Female",124,"#E0AC83","#211710","pink dress","leggings"],
  ["Lolo Andres","Grandparents","Male",166,"#B77C59","#9A9A9A","cream polo","slacks"],
  ["Lola Pilar","Grandparents","Female",151,"#D3A17E","#A0A0A0","floral dress","leggings"],
  ["Tito Ramon","Extended family","Male",174,"#9B6345","#211710","blue polo","slacks"],
  ["Tita Liza","Extended family","Female",158,"#D49B78","#211710","green blouse","long skirt"],
  ["Paolo Cruz","Friends","Male",176,"#C78B66","#17120F","green hoodie","black pants"],
  ["Bea Garcia","Friends","Female",160,"#E0B18D","#211710","yellow blouse","wide pants"],
  ["Jomar Dela Cruz","Friends","Male",169,"#A96E4F","#17120F","red tee","blue jeans"],
  ["Cheska Lim","Friends","Female",157,"#D9A27B","#211710","lavender top","skirt"],
  ["Kuya Enzo","Cousins","Male",181,"#B77A58","#21120F","white tee","cargo pants"],
  ["Aira Mendoza","Cousins","Female",166,"#E2B18C","#211710","orange blouse","blue jeans"],
  ["Liam Flores","Cousins","Male",145,"#C88961","#17120F","blue tee","shorts"],
  ["Yna Flores","Cousins","Female",139,"#D9A17B","#211710","mint dress","leggings"],
  ["Mang Tony","Neighbors","Male",170,"#A66B4B","#777777","gray polo","slacks"],
  ["Aling Cora","Neighbors","Female",153,"#D4A080","#888888","rose blouse","long skirt"],
  ["Rafael Aquino","School friends","Male",173,"#C68C69","#17120F","orange tee","black pants"],
  ["Sam Villanueva","School friends","Female",162,"#D9A17E","#211710","teal top","blue jeans"],
  ["Gab Torres","School friends","Male",168,"#A86E50","#17120F","navy hoodie","cargo pants"],
  ["Nina Bautista","School friends","Female",159,"#E2B28D","#211710","coral dress","leggings"],
  ["Kiko Ramos","Creators","Male",175,"#B87A58","#17120F","purple tee","black pants"],
  ["Dani Pascual","Creators","Female",164,"#D5A080","#211710","black blouse","wide pants"],
  ["Apo Isko","Grandparents","Male",164,"#A96D4E","#A5A5A5","cream polo","slacks"],
  ["Apo Selya","Grandparents","Female",149,"#D2A07E","#A5A5A5","blue dress","leggings"],
  ["Maya Navarro","Neighbors","Female",155,"#C88D6A","#211710","pink tee","shorts"],
  ["Tomas Valdez","Neighbors","Male",178,"#D09A73","#17120F","striped tee","blue jeans"],
  ["Rico Mercado","Cousins","Male",171,"#996143","#17120F","green tee","shorts"],
  ["Joy Santiago","Cousins","Female",161,"#E0AD87","#211710","purple dress","leggings"]
];
const palettes = ["#202b45","#e5a13a","#4e9d85","#d66a67","#8066bd","#e7d5b9","#4b83c5"];
export const starterCharacters = people.map((p,i)=>({
  id:`starter-${i+1}`, name:p[0], group:p[1], gender:p[2], height:p[3],
  skin:p[4], hair:p[5].trim(), shirt:palettes[i%palettes.length],
  pants:["#252b38","#315b8d","#594b3f","#242424"][i%4],
  outfit:p[6], bottoms:p[7], hairStyle:["short","bob","long","curly"][i%4],
  accessory:i%5===0?"glasses":"none", seed:i+1, isStarter:true
}));
export const skinTones = ["#8b573d","#a96b4c","#bd805d","#ce9270","#d9a17d","#e7b995","#f0c9a6"];
export const hairColors = ["#17120f","#302018","#59402e","#777777","#a5a5a5","#5a2520"];
export const clothingColors = ["#202b45","#e5a13a","#4e9d85","#d66a67","#8066bd","#f2eee8","#4b83c5","#202020"];