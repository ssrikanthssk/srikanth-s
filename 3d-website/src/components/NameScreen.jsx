import { useRef } from "react";

function NameScreen({ onFinished }) {
  return (
    <main className="fixed inset-0 z-[9999] h-dvh w-full overflow-hidden bg-black">

      <video
        src="/namevideo.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onFinished}
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-center
        "
      />

    </main>
  );
}

export default NameScreen;