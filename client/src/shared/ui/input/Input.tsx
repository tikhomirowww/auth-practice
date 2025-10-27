type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    error?: string;
};

export const Input = ({ error, ...props }: InputProps) => (
    <div className="flex flex-col gap-1">
        <input className="border p-2 rounded" {...props} />
        {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
);
