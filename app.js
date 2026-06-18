var states = {
  red:    { cls: 'red-on',    color: '#e53030', text: 'СТОЙ' },
  yellow: { cls: 'yellow-on', color: '#f0a500', text: 'ЖДИ'  },
  green:  { cls: 'green-on',  color: '#22cc44', text: 'ИДИ'  }
};
function syncHeight() {
  var lb = document.getElementById('light-box');
  var mb = document.getElementById('msg-box');
  mb.style.height = lb.offsetHeight + 'px';
}
function setLight(name) {
  ['red','yellow','green'].forEach(function(id) {
    document.getElementById(id).className = 'light';
  });
  document.getElementById(name).classList.add(states[name].cls);
  var msg = document.getElementById('msg');
  msg.style.color = states[name].color;
  msg.textContent = states[name].text;
}
setLight('green');
syncHeight();
window.addEventListener('resize', syncHeight);