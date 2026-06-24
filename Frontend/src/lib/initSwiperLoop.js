/**
 * Rebuild Swiper loop after slides/viewport change (used by home carousels).
 * @param {import("swiper").Swiper | null | undefined} swiper
 */
export function initSwiperLoop(swiper) {
  if (!swiper?.params?.loop || swiper.destroyed) return;
  swiper.loopDestroy();
  swiper.loopCreate();
  swiper.update();
}
