// Header background videos: loops each YouTube clip between its data-start and data-end seconds.
(function () {
  var frames = document.querySelectorAll(".video-hero iframe[data-start]");
  if (!frames.length) return;
  window.onYouTubeIframeAPIReady = function () {
    frames.forEach(function (f) {
      var start = parseFloat(f.getAttribute("data-start")) || 0;
      new YT.Player(f, { events: {
        onReady: function (e) { e.target.mute(); try { e.target.unloadModule("captions"); e.target.unloadModule("cc"); } catch (x) {} e.target.playVideo(); },
        onStateChange: function (e) {
          if (e.data === YT.PlayerState.PLAYING) { var fr = e.target.getIframe(); setTimeout(function () { fr.classList.add("on"); }, 250); try { e.target.unloadModule("captions"); e.target.unloadModule("cc"); } catch (x) {} }
          if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(start, true); e.target.playVideo(); }
        }
      } });
    });
  };
  var s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(s);
})();
