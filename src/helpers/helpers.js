export const sendWhatsappMessage = (phoneNumber, message) => {
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
}