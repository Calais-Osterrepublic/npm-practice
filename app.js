import { faker } from '@faker-js/faker';
import { animate } from "animejs";

document.querySelector("h1").textContent = faker.animal.petName()

animate ("h1", {
    translateX: "250px",
    translateY: "100px",
    rotate: "100turn"
})