 // ハンバーガーメニュー
 function DrawerMenu() {
    //定義
    const drawerIcon = document.querySelector('.p-drawer__icon');
    const bg = document.querySelector('.p-main-bg');
    const navItem = document.querySelector('.p-header__nav');
    const drawer = document.querySelector('.p-drawer');
    const drawerNavItem = document.querySelectorAll('.p-drawer__body a[href^="#"]');
    const headerHeight = document.querySelector('.p-header').offsetHeight;
    const body = document.querySelector('body');
    const breakpoint = 768;
    let isMenuOpen = false;
    let isMenuOpenAtBreakpoint = false;

   
  
    //メニューを開くアニメーション
    const openMenu = () => {
      if (!drawer.classList.contains("js-show")) {
        drawer.classList.add("js-show");
        drawerIcon.classList.add("js-show");
        bg.classList.add("is-show");
        navItem.classList.add("is-hidden");
        body.style.overflow = "hidden";
      }
    }
  
    //メニューを閉じるアニメーション
    const closeMenu = () => {
      if (drawer.classList.contains("js-show")) {
        drawer.classList.remove("js-show");
        drawerIcon.classList.remove("js-show");
        bg.classList.remove("is-show");
        body.style.overflow = "auto";
        navItem.classList.remove("is-hidden");
        isMenuOpen = false;
      }
    }
  
    //メニューの開閉動作
    const toggleMenu = () => {
      if (!drawer.classList.contains("js-show")) {
        openMenu();
      } else {
        closeMenu();
      }
    };
  
    //リサイズ処理
    const handleResize = () => {
      const bp = breakpoint;
      const windowWidth = window.innerWidth;
      if (windowWidth > bp && isMenuOpenAtBreakpoint) {
        closeMenu();
      } else if (windowWidth <= bp && drawer.classList.contains("js-show")) {
        isMenuOpenAtBreakpoint = true;
      }
    };
  
    //メニュー外クリック処理
    const clickOuter = (event) => {
      if (drawer.classList.contains("js-show") && !drawer.contains(event.target) && isMenuOpen) {
        closeMenu();
      } else if (drawer.classList.contains("js-show") && !drawer.contains(event.target)) {
        isMenuOpen = true;
      }
    }
  
    //該当箇所までスクロール
    const linkScroll = (target) => {
      if (target) {
        const targetPosition = target.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = targetPosition - headerHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  
    //ヘッダーアイコン クリック時
    drawerIcon.addEventListener("click", toggleMenu);
    //画面幅リサイズ時
    window.addEventListener("resize", handleResize);
    //メニュー外クリック時
    document.addEventListener("click", clickOuter);
    //ページ内リンクナビメニュー クリック時
    drawerNavItem.forEach(item => {
      item.addEventListener("click", event => {
        event.preventDefault();
        closeMenu();
        const targetItem = document.querySelector(item.getAttribute("href"));
        linkScroll(targetItem);
      });
    });
  };
  
  
  
 

    function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    if (links.length > 0) {
     
    links.forEach((item) => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        const targetId = item.getAttribute("href");
        const target = document.querySelector(targetId);
        if (target) {
          // headerの高さを取得 (実際のheaderのクラス名と差し替えてください)
          const headerOffset = document.querySelector(".l-header").offsetHeight;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      });
    });
  };
};
 
  
  
  // ハンバーガーメニュー

    //定義
    function toggleMenu() {
    const modalBtn1 = document.querySelector('.js-plan-btn div a');
    const bg = document.querySelector('.p-main-bg');
    const modalArea1 = document.querySelector('.p-plan__modal');
    const body = document.querySelector('body');

      if (modalBtn1 && bg && modalArea1) {
    modalBtn1.addEventListener('click',(el) => {
      el.preventDefault();
      modalArea1.classList.add("is-show");
      bg.classList.add("is-active");
      body.style.overflow = "hidden";
  
    });
  
    bg.addEventListener('click', ()  => {
      modalArea1.classList.remove("is-show");
      bg.classList.remove("is-active");
      body.style.overflow = "auto";
    });
    };
  };

  
  // ハンバーガーメニュー

    //定義
    function toggleMenu2() {
    const modalBtn2 = document.querySelector('.js-area-btn div a');
    const bg = document.querySelector('.p-main-bg');
    const modalArea2 = document.querySelector('.p-area__modal');
    const body = document.querySelector('body');


      if (modalBtn2 && bg && modalArea2) {
    modalBtn2.addEventListener('click', (el) => {
      el.preventDefault();
      modalArea2.classList.add("is-show");
      bg.classList.add("is-active");
      body.style.overflow = "hidden";
    });
  
    bg.addEventListener('click', ()  => {
      modalArea2.classList.remove("is-show");
      bg.classList.remove("is-active");
      body.style.overflow = "auto";
    })
    };
  };


//読み込んだ時に実行する関数
  document.addEventListener("DOMContentLoaded", () => {
    DrawerMenu();
    toggleMenu();
    toggleMenu2();
    smoothScroll();
  });
 
  