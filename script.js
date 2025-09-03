const share = document.querySelector(".share-links");
const share_img= document.querySelector(".share-field-icon");
const share_field=document.querySelector(".share-field");
const share_icon=document.querySelector(".share-field-icon");

console.log(share);


share.addEventListener("click", ()=>{
  console.log("Hi!");
  share_field.classList.toggle("active");
  share_icon.classList.toggle("share-field-icon-change");
  share.classList.toggle("share-links-change-color");
});
