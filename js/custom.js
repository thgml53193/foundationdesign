$(function () {
  // 헤더 스크롤 시 화이트 배경, 로고 및 텍스트 컬러 블랙으로 변경
  $(window).on("scroll", function () {
    let sc = $(this).scrollTop();
    if (sc >= 100) {
      $("header").addClass("on");
      $(".logo_wh").hide();
      $(".logo_bk").show();
    } else {
      $("header").removeClass("on");
      $(".logo_bk").hide();
      $(".logo_wh").show();
    }
  });

  // visual 자동페이드
  let total = $("#visual .bg li").length;
  console.log(total);

  let i = 0;
  let timer;

  start();
  function fade() {
    $("#visual .bg li").stop().fadeOut(1000);
    $("#visual .bg li").eq(i).stop().fadeIn(1000);
    $("#visual .num li").removeClass("on");
    $("#visual .num li").eq(i).addClass("on");
  }

  function start() {
    timer = setInterval(function () {
      if (i === total - 1) {
        i = 0;
      } else {
        i++;
      }
      fade();
    }, 3000);
  }

  $(".next").on("click", function () {
    clearInterval(timer);
    if (i === total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();
    start();
  });
  $(".prev").on("click", function () {
    clearInterval(timer);
    if (i === 0) {
      i = total - 1;
    } else {
      i--;
    }
    fade();
    start();
  });

  $(".play_bar .pause").on("click", function () {
    clearInterval(timer);
    $(".pause").hide();
    $(".play").show();
  });
  $(".play_bar .play").on("click", function () {
    start();
    $(".play").hide();
    $(".pause").show();
  });

  $(".num li").on("click", function () {
    clearInterval(timer);
    i = $(this).index();

    fade();
    start();
  });

  // con01 스크롤 시 숫자 증가

  // let con01 = $(".con01").offset().top;
  //  console.log(con01);

  let sc = false; // 카운트가 한번만 실행되게 하는 플래그
  $(window).on("scroll", function () {
    let scrollBottom = $(this).scrollTop() + $(this).height();

    let con01pos = $(".con01 > ul").offset().top + 150;

    if (scrollBottom >= con01pos && !sc) {
      sc = true; // 중복 실행 방지

      let num1 = 300; //시작값
      let num2 = 0;
      let num3 = 100;
      let end1 = 12580; //끝값
      let end2 = 124;
      let end3 = 3420;
      let count = 0; //증가횟수

      let timer = setInterval(function () {
        count++;
        num1 += 5;
        num2++;
        num3 += 2;
        $(".con01 .left span").text(num1);
        $(".con01 .center span").text(num2);
        $(".con01 .right span").text(num3);
        if (count >= 100) {
          $(".con01 .left span").text(end1);
          $(".con01 .center span").text(end2);
          $(".con01 .right span").text(end3);
          clearInterval(timer);
          f;
        }
      }, 25);
    }
  });

  // con02 스크롤 시 이미지, 텍스트 안 보이는 곳에서 안쪽으로 들어옴
  $(window).on("scroll", function () {
    //1. 현재 내 눈에 보이는 '화면 맨 밑바닥' 지점을 계산해 (scrollBottom)
    let scrollBottom = $(this).scrollTop() + $(this).height();

    // 2. .water와 .home이라는 박스들을 하나씩 검사해볼게
    $(".water, .home").each(function () {
      // 3. 만약 화면 맨 밑바닥(scrollBottom)이
      //    이 박스의 위치보다 200px 더 아래로 내려갔다면? (즉, 충분히 화면 안으로 들어왔다면)
      if (scrollBottom > $(this).offset().top + 200) {
        // 4. "자, 이제 움직여!" 하고 클래스(active)를 붙여줘
        $(this).addClass("active");
      }
    });
  });

  //con04 타이틀
  $(window).on("scroll", function () {
    let scrollBottom = $(this).scrollTop() + $(this).height();

    $(".con01 h3,.con01 p,.con01 ul,.con04 h3,.con04 p,.con04 button").each(
      function () {
        if (scrollBottom > $(this).offset().top + 50) {
          $(this).addClass("active");
        }
      },
    );
  });
  // con04 카드 뒤집기
  $(".wrap").on("mouseenter", function () {
    $(this).find(".card").toggleClass("on");
  });
  //con04 카드 스크롤 내렸을 때 첫번째거만 뒤집어두게 하기
  $(window).on("scroll", function () {
    let scrollBottom = $(this).scrollTop() + $(this).height();

    if (scrollBottom > $(".con04 .wrap:first-child").offset().top + 300) {
      $(".con04 .wrap:first-child").find(".card").addClass("on");
    }
  });
});
