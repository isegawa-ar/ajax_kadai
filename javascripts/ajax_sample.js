let number = 0;
let data = [];  // ajax.jsonから取得したデータを保持する変数

const button = document.getElementById('btn');
const titleArea = document.getElementById("title");
const contentArea = document.getElementById("content");
const videoArea = document.getElementById("video");

//ajax.jsonからデータを取得する関数
function getData() {
  const request = new XMLHttpRequest();
  request.onreadystatechange = function() {
    if (request.readyState == 4) {
      if (request.status == 200) {
        data = request.response;
        updateDisplay();
      }
    }
  };
  request.open("GET", "ajax.json");
  request.responseType = "json";
  request.send(null);
}

function updateDisplay() {
  titleArea.innerHTML = data[number].title;
  contentArea.innerHTML = data[number].content;
  videoArea.setAttribute("src", data[number].url);
  number == (data.length - 1) ? number = 0 : number++;
}

//ボタンがクリックされた際の処理
function changeVideo() {
  button.addEventListener('click', () => {
    if (data.length === 0) {
      getData();
    } else {
      updateDisplay();
    }
  });
}

window.onload = changeVideo;