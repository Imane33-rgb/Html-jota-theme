const bouton = document.querySelector(".bouton");
const navigation = document.querySelector("#navigation");

bouton.addEventListener("click", () => {
  navigation.classList.toggle("est-cache");
  document.body.classList.toggle("nav-ouverte");
  // alert("test");
});
