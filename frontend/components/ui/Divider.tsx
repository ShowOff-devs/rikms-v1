type DividerProps = {
    text: string;
  };
  
  export default function Divider({ text }: DividerProps) {
    return (
      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-3 text-xs text-slate-500">{text}</span>
        </div>
      </div>
    );
  }
  