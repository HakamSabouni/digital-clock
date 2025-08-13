 function checkTime(i) {
    if (i < 10) {i = '0' + i};
     return i;   
}

(function startTime() {
    const Today = new Date();
    var h = Today.getHours();
    var m = Today.getMinutes();
    
    m = checkTime(m);
  
    document.getElementById('clock').innerHTML = h + ":" + m;
     var t = setTimeout(startTime, 1000);
 })();


