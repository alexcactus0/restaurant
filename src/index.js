
import './style/style.css';
import './style/menu.css';
import './style/contact.css'
import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';
import Icon from './images/knife-fork.svg';

const img = document.createElement('img');
img.src = Icon;

export default img;

function clearContent() {
    document.getElementById('content').innerHTML = "";
}

function switchTab(loadFunction) {
    clearContent();
    loadFunction();
}

document.addEventListener('DOMContentLoaded', () => {
    loadHome();

    document.getElementById('homeBtn').addEventListener('click', () => switchTab(loadHome));
    document.getElementById('menuBtn').addEventListener('click', () => switchTab(loadMenu));
    document.getElementById('contactBtn').addEventListener('click', () => switchTab(loadContact));
});

// Div + clasName generator
export function Div(className) {
    this.element = document.createElement('div');
    if (className) this.element.classList.add(className);
}

// Items generator
export class Item {

    constructor(title, image = null, text, order = null, className) {
        this.title = title;
        this.image = image;
        this.text = text;
        this.order = document.createElement('button');
        this.order.textContent = 'Order';

        if (className) this.order.classList.add('orderBtn');
    }

    displayItem() {
        const card = new Div('menu-item').element;

        const cardTitle = document.createElement('h2');
        cardTitle.textContent = this.title;


        const cardImage = document.createElement('img');
        cardImage.src = this.image;
        const imgCon = new Div('imgCon').element;
        imgCon.appendChild(cardImage);
        const cardText = document.createElement('p');
        cardText.textContent = this.text;

        card.append(cardTitle, imgCon, cardText, this.order);
        return card;
    }
}

export class ContInfo {

    constructor(title, number, email, location, svg) {
        this.title = title;
        this.number = number;
        this.email = email;
        this.location = location;
    }

    displayInfo() {
        const info = new Div('info-card').element;

        const titleEl = new Div('title').element;
        const h2El = document.createElement('h2');
        h2El.textContent = this.title;
        titleEl.appendChild(h2El);

        const numberEl = new Div('number').element;
        const numberSvg = new Div('nsvg').element;
        numberEl.appendChild(numberSvg);

        const numText = document.createElement('span');
        numText.textContent = this.number;
        numberEl.appendChild(numText);

        const emailEl = new Div('email').element;
        const emailSvg = new Div('esvg').element;
        emailEl.appendChild(emailSvg);

        const emailText = document.createElement('span');
        emailText.textContent = this.email;
        emailEl.appendChild(emailText);

        const locationEl = new Div('location').element;
        const locationSvg = new Div('lsvg').element;
        const container = new Div('lcontainer').element;
        const locationText = document.createElement('span');
        locationText.textContent = this.location;
        container.append(locationSvg, locationText);
        const locationImg = new Div('loc-img').element;
        locationEl.append(container, locationImg);

        info.append(titleEl, numberEl, emailEl, locationEl);
        return info;
    }
}

export class ContactForm {
    constructor() {
        this.form = document.createElement('form');
        this.form.classList.add('contact-form');
    }

    createInput(labelText, type, name, placeholder) {
        const group = new Div('input-group').element;

        const label = document.createElement('label');
        label.textContent = labelText;

        const input = document.createElement('input');
        input.type = type;
        input.name = name;
        input.placeholder = placeholder;
        input.required = true;

        group.append(label, input);
        return group;
    }

    createTextArea(labelText, name, placeholder) {
        const group = new Div('text-group').element;

        const label = document.createElement('label');
        label.textContent = labelText;

        const textarea = document.createElement('textarea');
        textarea.name = name;
        textarea.placeholder = placeholder;
        textarea.rows = 4;
        textarea.required = true;

        group.append(label, textarea);
        return group;
    }

    createButton() {
        const btn = document.createElement('button');
        btn.type = 'submit';
        btn.classList.add('send-btn');
        btn.textContent = 'Send';

        return btn;
    }

    build() {

        const title = document.createElement('h2');
        title.textContent = 'Contact Us';

        const fullName = this.createInput('Full Name', 'text', 'fullname', 'Name..');
        const email = this.createInput('Email', 'email', 'email', 'example@gmail.com');
        const number = this.createInput('Number', 'number', 'number', '+111 2222 333');
        const textarea = this.createTextArea('Message', 'message', 'How can we help you?');
        const sendBtn = this.createButton();

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailIn = document.querySelector("input[name='email']").value.trim();
            const numIn = document.querySelector("input[name='number']").value.trim();
            const textIn = document.querySelector("textarea[name='message']").value.trim();
            
            if ((emailIn !== "" || numIn !== "") && textIn !== "") {
                alert('We got your Message!')
                this.form.reset();
            } else {
                alert('Please write a message and give us either your email or number so we can reach out!')
            }
        })



        this.form.append(title, fullName, email, number, textarea, sendBtn);
        return this.form;
    }
}