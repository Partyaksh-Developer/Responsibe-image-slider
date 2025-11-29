const sliderTabs = document.querySelectorAll(".slider-tab");
const sliderIndicator = document.querySelector(".slider-indicator");

// Update the indicator height and width
const updateIndicator = (tab, index) => {
  sliderIndicator.style.transform = `translateX(${tab.offsetleft - 20}px)`;
  sliderIndicator.stylew.width = `${tab.getBoundingClientRect().width}px`;
};

// Initialize swiper instance
const swiper = new Swiper(".slider-container", {
  effect: "fade",
  speed: 1300,
  loop: false,
  autoplay: {
    delay: 3000,
    // disableOnInteraction: false,
  },
  //   on: {
  //     slideChange: () => {
  //       const currentTabIndex = [...sliderTabs].indexOf(
  //         sliderTabs[swiper.activeIndex]
  //       );
  //       updateIndicator(sliderTabs[currentTabIndex], currentTabIndex);
  //     },
  //   },
});

// Update the slide and pagination on tab click
sliderTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    swiper.slideTo(index);
    // updateIndicator(tab, index);
  });
});

// updateIndicator(sliderTabs[0], 0);
// window.addEventListener("resize", () =>
//   updateIndicator(sliderTabs[swiper.activeIndex], 0)
// );
