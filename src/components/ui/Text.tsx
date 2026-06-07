

const Text = ({children, className}: { children: string, className?: string })  => {
    return (
        <div className={`text-3xl leading-normal tracking-widest ${className ?? 'text-justify'}`}>
            {children}
        </div>
    );
};

export default Text;
