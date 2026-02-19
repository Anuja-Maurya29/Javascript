/*Step 1: What is the DOM? (30 min)
DOM = JavaScript’s representation of the HTML page as a tree of nodes.
Everything in HTML → Node (element nodes, text nodes, attribute nodes).
Analogy: HTML = blueprint, DOM = live building you can change.
Activity: Open browser console and type:
console.dir(document); 
Explore properties like document.body, document.head*/

const list =document.getElementsByClassName("para");
console.log(list[0]);