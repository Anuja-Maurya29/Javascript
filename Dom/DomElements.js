//adding and removing html element nodes
//1)creating html element(node)
/*
steps:
1.create elemnet first 
2.then add it to the elemmnet using append

  */
//1) document.createElement(tagname)->it wiil create in memory
let para = document.createElement("p");
para.innerText = "THis is a dynamically generated paragraph";
para.class = "box1";
para.id = "para";
// document.body.appendChild(para);
let divId = document.getElementById("div");
//appendChild()->adding element as last child of parent
divId.appendChild(para);
//insertBefore()
let paraId = document.getElementById("para");
console.log(paraId);
const heading2 = document.createElement("h2");
heading2.innerText = " using insertBefore()";
divId.appendChild(heading2);
divId.insertBefore(paraId, heading2);

//2)element.remove()- > remove element
// const parent=document.getElementsByClassName("parent");
// const child=document.getElementsByClassName("para2");
// console.log('pppppppppp',parent[0]);
// // child[0].remove();
// console.log(child,'oooo')
// console.log(parent,"ppp");
// parent[0].removeChild(child);

const parent = document.getElementById("parentDiv");
const child = document.getElementById("childParagraph");
console.log(parent,'parenmt')
if (parent && child) {
  parent.removeChild(child);
  console.log("Paragraph removed!");
} else {
  console.log("Parent or child not found.");
}
