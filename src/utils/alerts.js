let audio;

/** Browsers only allow sound and notifications after a tap, so call this from a button. */
export function enableAlerts() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (Ctx && !audio) audio = new Ctx();
  audio?.resume();
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
}

export function ringAlert(title, body) {
  if (audio) {
    [0, 0.35, 0.7].forEach((delay) => {
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.frequency.value = 880;
      gain.gain.value = 0.3;
      tone.connect(gain).connect(audio.destination);
      tone.start(audio.currentTime + delay);
      tone.stop(audio.currentTime + delay + 0.25);
    });
  }
  navigator.vibrate?.([300, 100, 300]);
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body });
    } catch {
      // Some mobile browsers only allow notifications from a service worker.
    }
  }
}
