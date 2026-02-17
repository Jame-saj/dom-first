const mainContainer = document.getElementById('main-container');


const bookSection = document.createElement('section');
console.log(bookSection);
bookSection.innerHTML = `
<h1>Books I need to read</h1>
<ul>
<li>pj</li>
<li>jp</li>
</ul>
`
mainContainer.appendChild(bookSection);

const placeSection = document.createElement('section');
mainContainer.appendChild(placeSection);


// create h1
const h1 = document.createElement('h1');
h1.innerText = 'This is 2026';
placeSection.appendChild(h1);


// ul
const ul = document.createElement('ul');
const li = document.createElement('li');
li.innerText = 'okaybye';
ul.appendChild(li)
placeSection.appendChild(ul);