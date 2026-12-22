(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});}

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.06});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  /* faq */
  $$(".fq__q").forEach(function(q){
    q.addEventListener("click",function(){
      var it=q.closest(".fq"), a=it.querySelector(".fq__a"), on=it.classList.contains("on");
      it.classList.toggle("on",!on);
      a.style.maxHeight = on ? "0px" : (a.scrollHeight+4)+"px";
      q.querySelector("i").textContent = on ? "+" : "−";
    });
  });

  /* слайдер диаметра */
  var rng=$("#diaRange");
  if(rng){
    var hole=$("#diaHole"), ring=$("#diaRing"), val=$("#diaVal"), note=$("#diaNote");
    var MM2PX=0.62;               /* 1 мм = 0,62 px при ширине стены 600 мм */
    function draw(){
      var d=parseInt(rng.value,10), r=d*MM2PX/2;
      hole.setAttribute("r",r.toFixed(1));
      ring.setAttribute("r",(r+7).toFixed(1));
      val.textContent="Ø "+d;
      if(note) note.textContent = d<=60 ? "тонкие подводки и трассы кондиционера"
        : d<=110 ? "канализация, водоснабжение, отопление"
        : d<=160 ? "вытяжки, приточная вентиляция, продухи"
        : "проёмы в перекрытиях и большие продухи";
    }
    rng.addEventListener("input",draw); draw();
  }

  /* материалы */
  $$(".mats button").forEach(function(b){
    b.addEventListener("click",function(){
      $$(".mats button").forEach(function(x){x.classList.remove("on")});
      b.classList.add("on");
      var o=$("#matOut");
      if(o){
        o.querySelector("h3").textContent=b.dataset.name;
        o.querySelector("p").textContent=b.dataset.text;
        o.querySelector(".mat__sw").style.setProperty("--sw",b.dataset.col);
        o.querySelector(".mat__sw").style.background=b.dataset.col;
      }
    });
  });
})();
