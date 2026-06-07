

const Text = ({children}: { children: string })  => {
    return (
        <div className="text-justify text-3xl leading-normal tracking-widest">
            {children}
        </div>
    );
};

export default Text;
