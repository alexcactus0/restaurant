import { Div } from "./index";
import { ContInfo } from "./index";
import { ContactForm } from "./index";

export default function loadContact() {
    const content = document.getElementById('content');
    content.innerHTML = "";
    const section = new Div('contact').element;
    content.appendChild(section);

    const infoCard = new ContInfo('Contact details:', '+11 2222 3333 444', 'resto@gmail.com', 'Italy - Rom');
    section.appendChild(infoCard.displayInfo());

    const form = new ContactForm().build();
    section.appendChild(form);

}