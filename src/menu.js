
import { Div } from './index';
import { Item } from './index';

import mahPizza from './images/maPizza.jpg';
import quaPizza from './images/quaPizza.jpg';
import proPizza from './images/proPizza.jpg';
import diavPizza from './images/diavPizza.jpg';
import caPizza from './images/caPizza.jpg';
import fungiPizza from './images/fungiPizza.jpg';
import napoPizza from './images/napoPizza.jpg';
import trufflePizza from './images/trufflePizza.jpg';

// Prosciutto e Rucola, Diavola, Capricciosa, Funghi Porcini, Napoli, Tartufata

export default function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = "";
    const section = new Div('menu');

    content.appendChild(section.element);

    const maPizza = new Item('Margherita Pizza', mahPizza, 'This is a very delicious Pizza', 'order-Btn', 'orderBtn');
    const quahPizza = new Item('Quattro Formaggi', quaPizza, 'This is also good', 'order-btn', 'orderBtn');
    const prohPizza = new Item('Prosciutto e Rucola', proPizza, 'Try this one better', 'order-btn', 'orderBtn');
    const diavhPizza = new Item('Diavola', diavPizza, 'This is so good twin', 'order-btn', 'orderBtn');
    const cahPizza = new Item('Capricciosa', caPizza, 'This is better gang twin trust', 'order-btn', 'orderBtn');
    const fungihPizza = new Item('Funghi Porcini', fungiPizza, 'This is a gang bang vro', 'order-btn', 'orderBtn');
    const napohPizza = new Item('Napoli', napoPizza, 'This was cooked from Napolion himself gang', 'order-btn', 'orderBtn');
    const trufflehPizza = new Item('Tartufata', trufflePizza, 'This is a lot better js sybau', 'order-btn', 'orderBtn');
    
    section.element.append(maPizza.displayItem(), quahPizza.displayItem(), prohPizza.displayItem(), diavhPizza.displayItem(), cahPizza.displayItem(), fungihPizza.displayItem(), 
                        napohPizza.displayItem(), trufflehPizza.displayItem());

    
}