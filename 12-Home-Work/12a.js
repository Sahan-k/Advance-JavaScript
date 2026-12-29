const add = function() {
  console.log(2+3)
};
add();
add();

function runTwice(fun){
  fun();
  fun();
}

runTwice(function() {
  console.log('12b');
});

runTwice(add);

function updatebtn(){
  const btn = document.querySelector('.js-button');

  btn.innerHTML = 'Loading...';

  setTimeout(function() {
    btn.innerHTML = 'Finshed';
  },1000);
}

let timeoutId;
function addToCart(){
  const msg = document.querySelector('.message');
  msg.innerHTML = "Added";

  clearTimeout(timeoutId);

  timeoutId = setTimeout(function() {
    msg.innerHTML = '';
  },2000);
}