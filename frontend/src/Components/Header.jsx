function Header({text}) {
  return (
    <div className="bg-sky-50 w-full text-center p-5 flex justify-between">
      <p className="font-bold text-lg">{text}</p>
      <a
        href="/create"
        className="bg-slate-50 rounded-md border border-slate-200 text-sm p-2"
      >
        Create task
      </a>
    </div>
  );
}

export default Header;
