import "./styles.css";

const onClickAdd = () => {
  const inputText = document.getElementById("input-text").value;
  //空白判定
  if (!inputText.trim()) {
    document.getElementById("input-text").value = "";
    return;
  }
  document.getElementById("input-text").value = "";
  //li生成
  const li = document.createElement("li");
  const div = document.createElement("div");
  div.className = "list-row";

  const p = document.createElement("p");
  const completeButton = document.createElement("button");
  completeButton.innerText = "完了";
  completeButton.addEventListener("click", completeFunc);
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "削除";
  deleteButton.addEventListener("click", deleteFunc);

  p.className = "todo-item";
  p.innerText = inputText;

  div.appendChild(p);
  div.appendChild(completeButton);
  div.appendChild(deleteButton);
  li.appendChild(div);

  document.getElementById("incomplete-list").appendChild(li);
};

document.getElementById("add-button").addEventListener("click", onClickAdd);

const completeFunc = () => {
  alert("完了");
};
const deleteFunc = () => {
  alert("削除");
};
