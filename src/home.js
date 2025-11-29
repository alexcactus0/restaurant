import img from "./index.js";
import { Div } from './index.js';

export default function loadHome() {

    const content = document.getElementById('content');
    const section = new Div('home').element

    content.appendChild(section);

    const image = new Div('image').element;
    section.appendChild(image);

    const line = new Div('line').element
    image.appendChild(line);

    const svg = new Div('svg').element;
    line.appendChild(svg);
    svg.appendChild(img);
    
    const hero = document.createElement('h1');
    hero.textContent = 'My Restaurant';
    line.appendChild(hero);

    const headerTxt = new Div('header_txt').element;
    headerTxt.textContent = 'Welcome to our amazing Restaurant!'
    image.appendChild(headerTxt);

    const pizza = new Div('pizza_img').element;
    image.appendChild(pizza);

}
