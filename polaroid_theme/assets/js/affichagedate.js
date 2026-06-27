sectiondate = document.querySelector(".section-date");
var mydate = new Date();
var year = mydate.getFullYear();
var day = mydate.getDay();
var month = mydate.getMonth();
var daym = mydate.getDate();
if (daym < 10) daym = "0" + daym;
var dayarray = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
var montharray = [
  " January",
  " February",
  " March",
  " April",
  " May",
  " June",
  " July",
  " August",
  " September",
  " October",
  " November",
  " December",
];

sectiondate.innerHTML =
  dayarray[day] + ", " + daym + " " + montharray[month] + " " + year;
