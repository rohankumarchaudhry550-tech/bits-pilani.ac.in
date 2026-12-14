/**
 * Resilient Camera & Microphone acquisition with independent fallbacks,
 * AudioContext resume() on user gesture, and forced <video>.play().
 */

export async function acquireCameraAndMic() {
  if (typeof window !== 'undefined' && window.isSecureContext === false) {
    throw new Error(
      'Camera & Microphone require a secure HTTPS URL or localhost. Please open via https://bits-pilani-ac-in.vercel.app or http://localhost.'
    );
  }
  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    throw new Error('Browser navigator.mediaDevices.getUserMedia API is unavailable in this browser/webview.');
  }

  // Try combined first (best UX: single permission prompt)
  try {
    const combined = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      audio: true
    });
    const vTracks = combined.getVideoTracks();
    const aTracks = combined.getAudioTracks();
    return {
      stream: combined,
      cameraOk: vTracks.length > 0 && vTracks[0].readyState === 'live',
      micOk: aTracks.length > 0 && aTracks[0].readyState === 'live',
      warning: ''
    };
  } catch (combinedErr) {
    // If permission was strictly denied by user, rethrow actionable instructions right away
    if (combinedErr?.name === 'NotAllowedError' || combinedErr?.name === 'PermissionDeniedError') {
      throw new Error(
        'Permission denied by browser: Click the lock/camera icon in your browser address bar, set Camera & Microphone to "Allow", then click Retry.'
      );
    }

    // Otherwise try acquiring Video and Audio independently (handles missing mic, busy device, or overconstrained camera)
    let videoStream = null;
    let audioStream = null;
    let videoErr = '';
    let audioErr = '';

    try {
      videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
    } catch (ve) {
      videoErr = ve?.message || ve?.name || 'Camera unavailable';
    }

    try {
      audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (ae) {
      audioErr = ae?.message || ae?.name || 'Microphone unavailable';
    }

    const tracks = [
      ...(videoStream ? videoStream.getVideoTracks() : []),
      ...(audioStream ? audioStream.getAudioTracks() : [])
    ];

    if (tracks.length === 0) {
      throw new Error(
        `Unable to open Camera (${videoErr || 'blocked'}) or Microphone (${audioErr || 'blocked'}). Close other video apps (Zoom/Meet/Teams) and click Allow in browser settings.`
      );
    }

    const merged = new MediaStream(tracks);
    const camOk = merged.getVideoTracks().length > 0;
    const micOk = merged.getAudioTracks().length > 0;
    const notes = [];
    if (!camOk) notes.push(`Camera note: ${videoErr}`);
    if (!micOk) notes.push(`Mic note: ${audioErr}`);

    return {
      stream: merged,
      cameraOk: camOk,
      micOk,
      warning: notes.join(' | ')
    };
  }
}

export function attachStreamToVideo(videoEl, stream) {
  if (!videoEl || !stream) return;
  try {
    if (videoEl.srcObject !== stream) {
      videoEl.srcObject = stream;
    }
    videoEl.muted = true;
    videoEl.playsInline = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  } catch {
    // Ignore autoplay exceptions; metadata handler will retry
  }
}

export function startMicLevelMonitor(stream, onLevel) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx || !stream || stream.getAudioTracks().length === 0) {
    return () => {};
  }

  let ctx = null;
  let rafId = null;
  let stopped = false;

  try {
    ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      if (stopped) return;
      analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
      const avg = sum / dataArray.length;
      onLevel(Math.min(100, Math.round((avg / 65) * 100)));
      rafId = requestAnimationFrame(tick);
    };
    tick();
  } catch {
    // Ignore WebAudio restriction errors cleanly
  }

  return () => {
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (ctx) ctx.close().catch(() => {});
  };
}
