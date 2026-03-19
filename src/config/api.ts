const BASE_URL = `${window.APP_CONFIG.API_URL}`;
const IMAGE_URL = `${window.APP_CONFIG.IMAGE_URL}`;


const DEFAULT_TOKEN = "MFNj3PmhFW5Tk8YNUfzG7EsATSxl";


// Constants for passenger limit and error messages
const PASSENGER_LIMIT = 9;
const PASSENGER_LIMIT_MESSAGE = "Passenger limit is 9.";
const INFANT_EXCEED_ADULT_MESSAGE = "Infants can't exceed adults.";
const NO_FLIGHT_MESSAGE = "No Flight Available";
const NO_CITY_MESSAGE = "No city found.";

export { BASE_URL, DEFAULT_TOKEN, PASSENGER_LIMIT, PASSENGER_LIMIT_MESSAGE, INFANT_EXCEED_ADULT_MESSAGE, NO_FLIGHT_MESSAGE, NO_CITY_MESSAGE, IMAGE_URL }