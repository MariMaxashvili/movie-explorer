type LoaderProps = {
  text?: string;
};

function Loader({ text = "Loading..." }: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500" />
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}

export default Loader;
