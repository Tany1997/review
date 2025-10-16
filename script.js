//Переменая -хранит одно значение
//Массив - хранит несколько значений
reviews=[
  {name:"Иван",text:"Отличный товар"},
  {name:"Елена",text:"Быстро создали сайт"},
  {name:"Алексей",text:"Прекрасная работа!"},
  {name:"Юлия",text:"Прекрасная работа!"},
  {name:"Дмитрий",text:"Прекрасная работа!"}
]
//команда связка для того чтобы обращаться к тегу div  с id rev
//valueRev-аналог id rev и управляе тегом div
valuerev=document.getElementById("rev");
//всего 3 отзывы. Длина массива 3. отзыв ивана нулевой 
index=0; //интекс текущего отзыва
//функция для отображения отзыва
function view(){
  review=reviews[index];//отзыв ивана сохраняем в переменную review
  valuerev.innerHTML=`<h2>${review.name}</h2><p>${review.text}</p>`;
}
view();//вызов функции
function left(){
  index=(index-1+reviews.length)%reviews.length;;
  view();
}
function right(){
  index=(index+1)%reviews.length;;
  view();
}

