interface InputBoxProps {
    label?:string;
    type?:string
    placeholder: string;
    value: string|number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name?:string;
    max?:string;
    min?:string;
}

export const InputBox = ({label, type="text", placeholder, value, onChange, name, max, min }: InputBoxProps) => {
    return(
        <div className="flex flex-col gap-1.5 w-full">
            {label && (<label className="text-sm font-semibold text-[#9CA3AF] ml-1">{label}</label>)}
            <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} max={max} min={min}
            className="w-full px-4 py-2.5 bg-[#0B1220] border border-white/[0.06] rounded-xl text-[#E5E7EB] placeholder:text-[#6B7280] outline-none transition-all duration-200 focus:border-[#16A085] focus:ring-2 focus:ring-[#16A085]/20 hover:border-white/10"></input>
        </div>
    );
}