function NameScreen({ onFinished }) {
  return (
    <main className="fixed inset-0 z-50 flex h-dvh w-full items-center justify-center overflow-hidden bg-white">
      <video
        src="/namevideo.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onFinished}
        className="h-auto w-[90%] max-h-[80vh] object-contain"
      />
    </main>
  );
}

export default NameScreen;