// services.js - entry script for the services page
import { loadHeaderFooter } from "./utils.mjs";
import { loadServiceCards } from "./ServiceCards.mjs";

loadHeaderFooter();
loadServiceCards(document.querySelector(".service-list"));
