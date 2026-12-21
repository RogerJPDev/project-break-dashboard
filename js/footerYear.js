export function initCreateFooterDate() {

    const dateContainer = document.getElementById('footer-year');
    if (!dateContainer) return;

    const currentDate = new Date();
    const year =  currentDate.getFullYear();

    dateContainer.textContent = year;
    

}
