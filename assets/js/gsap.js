 //1文字ずつ表示
 window.addEventListener("load", function () {
    gsap.registerPlugin(ScrollTrigger);
    animateText();
    animateUnderText();
    animateUnderText2();
    animateUnderBtn();
    animateUnderBtnWrap();
    animateSlideShowImage();
    animateSlideShowImage2();
 });


//  スクロールするアニメーションを関数化

    function animateText() {
    const slideUpText = document.querySelectorAll('.animated__slideShow');
    const slideUpText2 = document.querySelectorAll('.animated__slideUp');
    new SplitType(slideUpText);
    slideUpText.forEach(item => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 70%", // 要素が上部から70%の位置で発火
        onEnter: () => {
          const chars = item.querySelectorAll('.char');
          gsap.to(chars, {
            opacity: 1, //最終の状態
            stagger: 0.06, //次のアニメーションまでの時間
           
          });
        }
      });
    });
  
  
    //1文字ずつ表示
    
    new SplitType(slideUpText2);
    slideUpText2.forEach(item => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 70%", // 要素が上部から70%の位置で発火
        onEnter: () => {
          const chars = item.querySelectorAll('.char');
          gsap.to(chars, {
            y: 0,
            stagger: 0.06, //次のアニメーションまでの時間
            delay: 2, //遅延
          });
        }
      });
    });
  };
  
     //見出しの文字が下から出現
     function animateUnderText() {
     const underTextItems = document.querySelectorAll('.c-heading-l1');
     underTextItems.forEach(item => {
       ScrollTrigger.create({
         trigger: item,
         start: "top 70%", // 要素が上部から70%の位置で発火
         onEnter: () => {
           // 要素内に入ったら、js-showクラスをつける
           item.classList.add("is-active");
         }
       });
     });
    };
  
  
      //見出しの文字が下から出現
      function animateUnderText2() {
      const underTextItems2 = document.querySelectorAll('.c-heading-l2');
      underTextItems2.forEach(item => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 70%", // 要素が上部から70%の位置で発火
          onEnter: () => {
            // 要素内に入ったら、js-showクラスをつける
            item.classList.add("is-active");
          }
        });
      });
    };
  
       //見出しの文字が下から出現
       function animateUnderBtn() {
       const underBtnItems = document.querySelectorAll('.c-main__btn');
       underBtnItems.forEach(item => {
         ScrollTrigger.create({
           trigger: item,
           start: "top 70%", // 要素が上部から70%の位置で発火
           onEnter: () => {
             // 要素内に入ったら、js-showクラスをつける
             item.classList.add("is-active");
           }
         });
       });
      };
  
        //見出しの文字が下から出現
        function animateUnderBtnWrap() {
        const underBtnWrap = document.querySelector('.p-best-planner__btn-wrap');
        
          ScrollTrigger.create({
            trigger: underBtnWrap,
            start: "top 70%", // 要素が上部から70%の位置で発火
            onEnter: () => {
              // 要素内に入ったら、js-showクラスをつける
              underBtnWrap.classList.add("is-active");
            }
          });
        };
  
        function animateSlideShowImage() {
          const slideShowImage1 = document.querySelectorAll('.c-reccomend__item');
  
          slideShowImage1.forEach((item, index) => {
            ScrollTrigger.create({
              trigger: item,
              start: "top 70%", // 要素が上部から70%の位置で発火
              end: "top 70%",
              onEnter: () => {
                // 要素内に入ったら、js-showクラスをつける
                item.classList.add("is-active");
                item.style.animationDelay = `${index * 0.1}s`; 
              },
            
            });
          
           });
          };
  
          function animateSlideShowImage2() {
           const slideShowImage2 = document.querySelectorAll('.p-instgram__item');
  
           slideShowImage2.forEach((item, index) => {
             ScrollTrigger.create({
               trigger: item,
               start: "top 100%", // 要素が上部から70%の位置で発火
              
               onEnter: () => {
                 // 要素内に入ったら、js-showクラスをつける
                 item.classList.add("is-active");
                 item.style.animationDelay = `${index * 0.1}s`; 
               },
             
             });
          
           
            });
          };