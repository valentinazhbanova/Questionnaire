const image = document.querySelector('#myImage');
const textOne = document.querySelector('h1');
const textTwo = document.querySelector('h2');

const buttonOne = document.querySelector('#one');
const buttonTwo = document.querySelector('#two');

buttonOne.addEventListener('click', fruits);
buttonTwo.addEventListener('click', vegetables);

function fruits() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8ZnJ1aXR8ZW58MHx8MHx8&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Fruits are very useful for our body';
    textTwo.textContent ='Which fruit has more vitamins?';
    buttonOne.textContent = 'Apple';
    buttonTwo.textContent = 'Orange';
    buttonOne.addEventListener('click', apple);
    buttonTwo.addEventListener('click', orange);
}

function apple() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1606757389723-23c4bf501fba?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MjB8fGFwcGxlfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Apple';
    textTwo.textContent ='Apple improves bowel function';
    buttonOne.style = 'display:none';
    buttonTwo.style = 'display:none';
}

function orange() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1609424572698-04d9d2e04954?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTd8fG9yYW5nZXxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Orange';
    textTwo.textContent ='Oranges are an extremely rich source of many vitamins and microelements';
    buttonOne.style = 'display:none';
    buttonTwo.style = 'display:none';
}

function vegetables() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1518843875459-f738682238a6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8dmVnZXRhYmxlfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Vegetables are very useful for our body.';
    textTwo.textContent ='Which vegetable has more vitamins?';
    buttonOne.textContent = 'Tomato';
    buttonTwo.textContent = 'Cabbage';
    buttonOne.addEventListener('click', tomato);
    buttonTwo.addEventListener('click', cabbage);
}

function tomato() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1607305387299-a3d9611cd469?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8dG9tYXRvfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Tomato';
    textTwo.textContent ='Tomato is an important source of antioxidant';
    buttonOne.style = 'display:none';
    buttonTwo.style = 'display:none';
}

function cabbage() {
    image.setAttribute('src', 'https://images.unsplash.com/photo-1603049404411-13c2ca81a316?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGNhYmJhZ2V8ZW58MHx8MHx8&auto=format&fit=crop&w=1200&q=60');
    textOne.textContent = 'Cabbage';
    textTwo.textContent ='Cabbage is rich in vitamins A, B1, P, K, B6, U';
    buttonOne.style = 'display:none';
    buttonTwo.style = 'display:none';
}

gsap.to('h2', {
  text:'What do you like more, fruits or vegetables?', 
  duration:3,
  ease:'power1.in',
  delay:0.5
})

gsap.from('.btn', {duration: 1, delay: 3.5, y: 100, ease: 'power2.in', opacity: 0})