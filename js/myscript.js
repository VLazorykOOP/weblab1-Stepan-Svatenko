// document.body.innerHTML = '<h1> Run JavaScript</h1>'
const select = document.getElementById('sel_item');
const image_input = document.getElementById('image_input');
select.addEventListener('change', () => {
    if (select.value === '1') {
        image_input.type = 'file';
    }
    if (select.value === '0') {
        image_input.type = 'hidden';
    }
});



const main = document.getElementsByClassName('content')[0];
function addNews() {
    const readForm = new FormData(document.getElementById('news_form'));
    const news_title = readForm.get('news_title');
    const news_text = readForm.get('news_text');
    const image = readForm.get('image');
    const display_image = URL.createObjectURL(readForm.get('display_image'));
    const news = {
        news_title,
        news_text,
        image,
        display_image
    };
    console.log(news);

    // then add block
    const block = document.createElement('div');
    block.classList.add('block');
    block.innerHTML = `
        <div class="title">${news.news_title}</div>
        <div class="image"> <img src="${news.image}" alt=""> </div>
        <div class="text">${news.news_text}</div>
    `;
    main.appendChild(block);
}