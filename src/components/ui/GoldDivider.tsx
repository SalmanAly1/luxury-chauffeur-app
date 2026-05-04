export default function GoldDivider() {
  return (
    <div aria-hidden="true" className="bg-[var(--bg)] py-6">
      <div className="mx-auto h-px w-full max-w-7xl px-6 lg:px-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.6)] to-transparent" />
      </div>
    </div>
  );
}

