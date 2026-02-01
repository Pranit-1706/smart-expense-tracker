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
            {label && (<label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>)}
            <input type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} max={max} min={min}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 hover:border-gray-400"></input>
        </div>
    );
}