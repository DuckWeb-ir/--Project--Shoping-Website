import axios from "axios";

export const sendContactUsMessage = async(form) =>await axios.post(
    'https://shopino.pachim.run/api/contact-us',
    form
)