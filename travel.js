function changetheme() {
document.body.style.backgroundColor = "#333";
document.body.style.color = "#f0f0f0";
document.querySelectorAll('.destinations').forEach(el => {
  el.style.backgroundColor = "#555";
  el.addEventListener('mouseenter', function() {
    el.style.backgroundColor = "#666";
  });
  el.addEventListener('mouseleave', function() {
    el.style.backgroundColor = "#555";
  });
});

document.querySelectorAll('.reviews').forEach(el => {
  el.style.backgroundColor = "#555";
  el.addEventListener('mouseenter', function() {
    el.style.backgroundColor = "#666";
  });
  el.addEventListener('mouseleave', function() {
    el.style.backgroundColor = "#555";
  });
});
}
function resettheme() {
document.body.style.backgroundColor = "#fff";
document.body.style.color = "#000";
document.querySelectorAll('.destinations').forEach(el => {
  el.style.backgroundColor = "#f2f2f2";
  el.addEventListener('mouseenter', function() {
    el.style.backgroundColor = "#eee";
  });
  el.addEventListener('mouseleave', function() {
    el.style.backgroundColor = "#f2f2f2";
  });
});

document.querySelectorAll('.reviews').forEach(el => {
  el.style.backgroundColor = "#fff";
  el.addEventListener('mouseenter', function() {
    el.style.backgroundColor = "#eee";
  });
  el.addEventListener('mouseleave', function() {
    el.style.backgroundColor = "#fff";
  });
});
}

const themeToggleBtn = document.getElementById('changetheme');

themeToggleBtn.addEventListener('click', () => {
  themeToggleBtn.textContent = "changed";
});
